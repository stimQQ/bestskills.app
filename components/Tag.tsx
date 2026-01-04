interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'official' | 'category';
}

export function Tag({ children, variant = 'default' }: TagProps) {
  const variants = {
    default: 'bg-[#27272a] text-[#a1a1aa]',
    official: 'bg-[#052e16] text-[#4ade80]',
    category: 'bg-[#27272a] text-[#a1a1aa]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs ${variants[variant]}`}>
      {children}
    </span>
  );
}
