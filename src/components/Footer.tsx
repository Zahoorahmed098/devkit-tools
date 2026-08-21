import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#060911] py-8 mt-16 text-xs text-slate-400">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p className="font-semibold text-slate-200">DevKit Tools © 2026</p>
          <p className="text-[11px] text-slate-500">Fast, local, browser-based web development utilities.</p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link>
          <Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
