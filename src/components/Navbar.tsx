import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-3 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <Link href="/" className="text-lg font-bold text-white tracking-tight flex items-center gap-1.5">
          DevKit <span className="text-blue-500">Tools</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-5 text-xs font-medium text-slate-300 overflow-x-auto w-full sm:w-auto justify-start sm:justify-end py-1 scrollbar-none">
          <Link href="/" className="hover:text-blue-400 whitespace-nowrap px-1.5 py-1 rounded bg-slate-800/50">Home</Link>
          <Link href="/about" className="hover:text-blue-400 whitespace-nowrap px-1.5 py-1">About</Link>
          <Link href="/privacy" className="hover:text-blue-400 whitespace-nowrap px-1.5 py-1">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-400 whitespace-nowrap px-1.5 py-1">Terms</Link>
          <Link href="/contact" className="hover:text-blue-400 whitespace-nowrap px-1.5 py-1">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
