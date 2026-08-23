import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50 overflow-hidden">
      <div className="w-full max-w-full px-3 py-2.5 flex flex-col items-center justify-center gap-2">
        <Link href="/" className="text-base font-bold text-white tracking-tight shrink-0">
          DevKit <span className="text-blue-500">Tools</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold text-slate-300 w-full">
          <Link href="/" className="hover:text-blue-400 py-0.5">Home</Link>
          <Link href="/about" className="hover:text-blue-400 py-0.5">About</Link>
          <Link href="/privacy" className="hover:text-blue-400 py-0.5">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-400 py-0.5">Terms</Link>
          <Link href="/contact" className="hover:text-blue-400 py-0.5">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
