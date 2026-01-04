interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'official' | 'category';
}

export function Tag({ children, variant = 'default' }: TagProps) {
  const variants = {
    default: 'bg-[#262626] text-gray-300',
    official: 'bg-blue-500/20 text-blue-400',
    category: 'bg-purple-500/20 text-purple-400',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}
