import type { Metadata } from 'next';
import {
  DEFAULT_LOCALE,
  HREFLANG,
  LOCALES,
  OG_LOCALE,
  type Locale,
  localePath,
} from './i18n';
import { getCategoryGuide } from './category-guides';
import { getMessages } from './messages';
import type { Category, Skill } from './types';

export const SITE_URL = 'https://bestskills.app';
export const SITE_NAME = 'BestSkills';
export const GITHUB_REPO_URL = 'https://github.com/stimQQ/bestskills.app';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

/** Trailing-slash canonical URL matching next.config.ts trailingSlash: true */
export function canonicalUrl(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  if (localized === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${localized.endsWith('/') ? localized : `${localized}/`}`;
}

/** Alternates block with canonical and hreflang links for all 4 locales + x-default */
export function buildAlternates(locale: Locale, path: string): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[HREFLANG[loc]] = canonicalUrl(loc, path);
  }
  languages['x-default'] = canonicalUrl(DEFAULT_LOCALE, path);

  return {
    canonical: canonicalUrl(locale, path),
    languages,
  };
}

export function buildPageMetadata(
  locale: Locale,
  path: string,
  opts: {
    title: string;
    description: string;
    keywords?: string | string[];
    type?: 'website' | 'article';
  },
): Metadata {
  const url = canonicalUrl(locale, path);
  const altLocales = LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]);

  return {
    title: opts.title,
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: buildAlternates(locale, path),
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      type: opts.type ?? 'website',
      locale: OG_LOCALE[locale],
      alternateLocale: altLocales,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: opts.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildHomeJsonLd(locale: Locale, updatedAt: string) {
  const t = getMessages(locale);
  const pageUrl = canonicalUrl(locale, '/');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        sameAs: [GITHUB_REPO_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: pageUrl,
        inLanguage: HREFLANG[locale],
        description: t.meta.siteDescription,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.siteTitle,
        description: t.meta.siteDescription,
        inLanguage: HREFLANG[locale],
        isPartOf: { '@id': `${SITE_URL}/#website` },
        ...(updatedAt ? { dateModified: updatedAt } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: HREFLANG[locale],
        mainEntity: t.guide.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildCategoryJsonLd(locale: Locale, category: Category, skills: Skill[]) {
  const t = getMessages(locale);
  const guide = getCategoryGuide(locale, category.id);
  const homeUrl = canonicalUrl(locale, '/');
  const pageUrl = canonicalUrl(locale, `/category/${category.id}`);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.categoryPage.metaTitle(category.name),
        description: t.categoryPage.metaDescription(category.name, category.description, skills.length),
        inLanguage: HREFLANG[locale],
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.categoryPage.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: category.name, item: pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        name: category.name,
        numberOfItems: skills.length,
        itemListElement: skills.map((skill, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: canonicalUrl(locale, `/skill/${skill.id}`),
          name: skill.name,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: HREFLANG[locale],
        mainEntity: guide.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildSkillJsonLd(locale: Locale, skill: Skill, category: Category | null, updatedAt: string) {
  const t = getMessages(locale);
  const homeUrl = canonicalUrl(locale, '/');
  const categoryUrl = category ? canonicalUrl(locale, `/category/${category.id}`) : homeUrl;
  const pageUrl = canonicalUrl(locale, `/skill/${skill.id}`);
  const skillsSource = skill.install.path
    ? `https://github.com/${skill.install.source}/tree/${skill.install.branch}/${skill.install.path}`
    : skill.install.source;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: skill.name,
        description: skill.intro.tagline,
        url: pageUrl,
        inLanguage: HREFLANG[locale],
        applicationCategory: category?.name ?? 'UtilitiesApplication',
        operatingSystem: 'macOS, Linux, Windows (Claude Code, Codex, Cursor, OpenCode)',
        softwareRequirements:
          skill.intro.requirements.length > 0 ? skill.intro.requirements.join('; ') : t.skillPage.nothingExtra,
        keywords: skill.tags.join(', '),
        sameAs: [skill.githubUrl],
        author: {
          '@type': 'Person',
          name: skill.author,
          url: `https://github.com/${skill.install.source.split('/')[0]}`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        ...(skill.license ? { license: skill.license } : {}),
        ...(updatedAt ? { dateModified: updatedAt } : {}),
      },
      {
        '@type': 'HowTo',
        name: `${t.skillPage.howToInstall}: ${skill.name}`,
        description: skill.intro.tagline,
        inLanguage: HREFLANG[locale],
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: t.install.cliTitle,
            text: `npx skills add ${skillsSource}`,
          },
          ...skill.intro.howItWorks.map((text, index) => ({
            '@type': 'HowToStep',
            position: index + 2,
            text,
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.skillPage.home, item: homeUrl },
          ...(category
            ? [{ '@type': 'ListItem', position: 2, name: category.name, item: categoryUrl }]
            : []),
          {
            '@type': 'ListItem',
            position: category ? 3 : 2,
            name: skill.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildGettingStartedJsonLd(locale: Locale) {
  const t = getMessages(locale);
  const homeUrl = canonicalUrl(locale, '/');
  const pageUrl = canonicalUrl(locale, '/getting-started');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: t.gettingStarted.h1,
        description: t.gettingStarted.metaDescription,
        inLanguage: HREFLANG[locale],
        step: t.gettingStarted.cliSteps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: step.title,
          text: step.body,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.categoryPage.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: t.nav.gettingStarted, item: pageUrl },
        ],
      },
    ],
  };
}
