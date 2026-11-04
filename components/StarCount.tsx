import { formatStars } from '@/lib/format';

export function StarCount({ stars, className = '' }: { stars: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-sm text-[#a1a1aa] tabular-nums ${className}`}
      title={`${stars.toLocaleString('en-US')} GitHub stars`}
    >
      <svg className="w-3.5 h-3.5 text-[#facc15]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" />
      </svg>
      {formatStars(stars)}
    </span>
  );
}
