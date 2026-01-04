import { Platform, PLATFORM_INFO } from '@/lib/types';

interface PlatformBadgesProps {
  platforms?: Platform[];
  showAll?: boolean;
  size?: 'sm' | 'md';
}

const ALL_PLATFORMS: Platform[] = ['claude-code', 'claude-ai', 'api'];

export function PlatformBadges({ platforms, showAll = false, size = 'sm' }: PlatformBadgesProps) {
  const supportedPlatforms = platforms || ALL_PLATFORMS;
  const displayPlatforms = showAll ? ALL_PLATFORMS : supportedPlatforms;

  const sizeClasses = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1 text-sm';

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {displayPlatforms.map((platform) => {
        const isSupported = supportedPlatforms.includes(platform);
        const info = PLATFORM_INFO[platform];

        return (
          <span
            key={platform}
            title={info.description}
            className={`inline-flex items-center rounded-md font-medium transition-colors ${sizeClasses} ${
              isSupported
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-[#27272a] text-[#52525b] border border-[#3f3f46]'
            }`}
          >
            {info.name}
          </span>
        );
      })}
    </div>
  );
}
