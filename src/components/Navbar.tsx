import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col items-center justify-between gap-2.5">
        <Link href="/" className="text-lg font-bold text-white tracking-tight">
          DevKit <span className="text-blue-500">Tools</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-300 w-full">
          <Link href="/" className="hover:text-blue-400 px-1 py-0.5">Home</Link>
          <Link href="/about" className="hover:text-blue-400 px-1 py-0.5">About</Link>
          <Link href="/privacy" className="hover:text-blue-400 px-1 py-0.5">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-400 px-1 py-0.5">Terms</Link>
          <Link href="/contact" className="hover:text-blue-400 px-1 py-0.5">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
