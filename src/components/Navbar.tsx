import Link from 'link';

export default function Navbar() {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center justify-center w-full sm:w-auto">
          <Link href="/" className="text-lg font-bold text-white tracking-tight flex items-center gap-1">
            DevKit <span className="text-blue-500">Tools</span>
          </Link>
        </div>
        <nav className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-slate-300 w-full sm:w-auto">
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
