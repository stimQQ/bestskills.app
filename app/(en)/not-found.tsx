import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-white">404</h1>
      <p className="mt-3 text-[#a1a1aa]">This page could not be found.</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center px-5 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        Back to BestSkills
      </Link>
    </div>
  );
}
