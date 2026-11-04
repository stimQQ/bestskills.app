/**
 * Small GitHub client for the skills pipeline: token lookup, rate-limit aware
 * JSON requests, raw file downloads and a bounded concurrency helper.
 */

import { execSync } from 'node:child_process';

const API = 'https://api.github.com';
const RAW = 'https://raw.githubusercontent.com';

function resolveToken(): string {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execSync('gh auth token', { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    throw new Error('No GitHub token: set GITHUB_TOKEN or log in with `gh auth login`.');
  }
}

const TOKEN = resolveToken();

/** Abort hung requests; they are retried like network errors. */
const REQUEST_TIMEOUT_MS = 30_000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** GET a GitHub API path. Returns null for 404/409/451 (missing, empty or blocked repos). */
export async function githubApi<T>(pathOrUrl: string): Promise<T | null> {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : `${API}${pathOrUrl}`;

  for (let attempt = 0; attempt < 6; attempt++) {
    let response: Response;
    try {
      response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'bestskills-pipeline',
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch {
      await sleep(2000 * (attempt + 1));
      continue;
    }

    if (response.ok) return (await response.json()) as T;
    if ([404, 409, 451].includes(response.status)) return null;

    if (response.status === 403 || response.status === 429) {
      const reset = Number(response.headers.get('x-ratelimit-reset'));
      const retryAfter = Number(response.headers.get('retry-after'));
      const waitMs = retryAfter
        ? retryAfter * 1000
        : reset
          ? Math.max(reset * 1000 - Date.now(), 5000)
          : 30000;
      console.warn(`  rate limited on ${url}, waiting ${Math.ceil(waitMs / 1000)}s`);
      await sleep(Math.min(waitMs + 1000, 15 * 60 * 1000));
      continue;
    }

    await sleep(2000 * (attempt + 1));
  }

  console.warn(`  giving up on ${url}`);
  return null;
}

/** Run a GraphQL query; returns `data` (partial data is fine, e.g. when a repo was deleted). */
export async function githubGraphql<T>(query: string): Promise<T | null> {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(`${API}/graphql`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json',
          'User-Agent': 'bestskills-pipeline',
        },
        body: JSON.stringify({ query }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (response.ok) {
        const body = (await response.json()) as { data?: T };
        return body.data ?? null;
      }
    } catch {
      // retry below
    }
    await sleep(3000 * (attempt + 1));
  }
  return null;
}

/** Download a file from raw.githubusercontent.com. Returns null when it is missing or not UTF-8 text. */
export async function githubRaw(fullName: string, ref: string, filePath: string): Promise<string | null> {
  const encodedPath = filePath.split('/').map(encodeURIComponent).join('/');
  const url = `${RAW}/${fullName}/${encodeURIComponent(ref)}/${encodedPath}`;

  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${TOKEN}`, 'User-Agent': 'bestskills-pipeline' },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (response.ok) {
        const buffer = Buffer.from(await response.arrayBuffer());
        if (buffer.includes(0)) return null; // binary
        return buffer.toString('utf-8');
      }
      if (response.status === 404) return null;
      if (response.status === 429 || response.status >= 500) {
        await sleep(3000 * (attempt + 1));
        continue;
      }
      return null;
    } catch {
      await sleep(2000 * (attempt + 1));
    }
  }
  return null;
}

/** Run `worker` over `items` with at most `limit` in flight, preserving order. */
export async function mapPool<T, R>(
  items: T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
  onProgress?: (done: number, total: number) => void,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  let done = 0;

  async function run() {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index], index);
      done++;
      onProgress?.(done, items.length);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

export { sleep };
