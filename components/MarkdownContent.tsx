'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-invert prose-sm max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Headings
          h1: ({ children }) => (
            <h1 className="text-2xl font-semibold text-white mt-8 mb-4 first:mt-0">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl font-medium text-white mt-6 mb-3 border-b border-[#27272a] pb-2">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-medium text-white mt-5 mb-2">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-base font-medium text-white mt-4 mb-2">{children}</h4>
          ),
          // Paragraphs
          p: ({ children }) => (
            <p className="text-base text-[#a1a1aa] leading-relaxed mb-4">{children}</p>
          ),
          // Lists
          ul: ({ children }) => (
            <ul className="list-disc list-inside text-[#a1a1aa] mb-4 space-y-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside text-[#a1a1aa] mb-4 space-y-1">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="text-base text-[#a1a1aa]">{children}</li>
          ),
          // Code blocks
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;

            if (isInline) {
              return (
                <code className="bg-[#27272a] text-[#e879f9] px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                  {children}
                </code>
              );
            }

            return (
              <code className="block bg-[#0f0f0f] p-4 rounded-lg text-sm font-mono text-[#a1a1aa] overflow-x-auto" {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="bg-[#0f0f0f] border border-[#27272a] rounded-lg mb-4 overflow-x-auto">
              {children}
            </pre>
          ),
          // Tables
          table: ({ children }) => (
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border border-[#27272a] rounded-lg">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[#18181b]">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-2 text-left text-sm font-medium text-white border-b border-[#27272a]">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2 text-sm text-[#a1a1aa] border-b border-[#27272a]">{children}</td>
          ),
          // Links
          a: ({ href, children }) => (
            <a href={href} className="text-[#60a5fa] hover:text-[#93c5fd] underline" target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          // Blockquotes
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#3f3f46] pl-4 italic text-[#71717a] mb-4">
              {children}
            </blockquote>
          ),
          // Horizontal rules
          hr: () => <hr className="border-[#27272a] my-6" />,
          // Strong and emphasis
          strong: ({ children }) => (
            <strong className="font-semibold text-white">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[#d4d4d8]">{children}</em>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
