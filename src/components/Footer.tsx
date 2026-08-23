import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 py-8 text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} DevKit Tools. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-white">About Us</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          <Link href="/contact" className="hover:text-white">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
}
