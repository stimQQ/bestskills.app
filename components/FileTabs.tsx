'use client';

import { useState } from 'react';
import { CopyButton } from './CopyButton';
import { DownloadButton } from './DownloadButton';

interface FileTab {
  name: string;
  content: string;
}

interface FileTabsProps {
  files: FileTab[];
  skillId: string;
}

export function FileTabs({ files, skillId }: FileTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFile = files[activeIndex];

  // Combine all files into a single download
  const allFilesContent = files
    .map((file) => `${'='.repeat(60)}\n# FILE: ${file.name}\n${'='.repeat(60)}\n\n${file.content}`)
    .join('\n\n');

  return (
    <div>
      {/* Actions */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-white">Files</h2>
        <div className="flex items-center gap-2">
          <CopyButton text={activeFile.content} label="Copy" />
          <CopyButton text={allFilesContent} label="Copy All" />
          <DownloadButton
            content={allFilesContent}
            filename={`${skillId}.md`}
          />
        </div>
      </div>

      {/* File Container */}
      <div className="rounded-xl bg-[#0a0a0a] border border-[#27272a] overflow-hidden">
        {/* Tabs Header */}
        <div className="bg-[#18181b] border-b border-[#27272a] flex items-center overflow-x-auto">
          {files.map((file, index) => (
            <button
              key={file.name}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
                index === activeIndex
                  ? 'text-white border-white bg-[#0a0a0a]'
                  : 'text-[#71717a] border-transparent hover:text-[#a1a1aa] hover:bg-[#27272a]/50'
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>

        {/* File Content */}
        <div className="max-h-[600px] overflow-y-auto">
          <pre className="p-4 text-sm text-[#e4e4e7] font-mono whitespace-pre-wrap leading-relaxed">
            {activeFile.content}
          </pre>
        </div>
      </div>
    </div>
  );
}
