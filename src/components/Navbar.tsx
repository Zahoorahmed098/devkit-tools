import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
        <Link href="/" className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
          DevKit <span className="text-blue-500">Tools</span>
        </Link>
        <nav className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-blue-400 transition-colors px-1 py-0.5">Home</Link>
          <Link href="/about" className="hover:text-blue-400 transition-colors px-1 py-0.5">About</Link>
          <Link href="/privacy" className="hover:text-blue-400 transition-colors px-1 py-0.5">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-400 transition-colors px-1 py-0.5">Terms</Link>
          <Link href="/contact" className="hover:text-blue-400 transition-colors px-1 py-0.5">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
