'use client';

import JSZip from 'jszip';

interface SkillFile {
  name: string;
  content: string;
}

interface ZipDownloadButtonProps {
  files: SkillFile[];
  skillId: string;
}

export function ZipDownloadButton({ files, skillId }: ZipDownloadButtonProps) {
  const handleDownload = async () => {
    const zip = new JSZip();

    // Add each file to the zip with original filename
    for (const file of files) {
      zip.file(file.name, file.content);
    }

    // Generate and download the zip
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${skillId}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleDownload}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] rounded-lg transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Download ZIP
    </button>
  );
}
