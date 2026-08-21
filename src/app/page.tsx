'use client';
import { Code2, Sparkles, Type, FileJson, ArrowRight, FileCode, KeyRound, FileDiff, LayoutGrid, Palette, Hash, FileText } from 'lucide-react';
import Link from 'next/link';

const TOOLS = [
  { id: 'json-formatter', name: 'JSON Studio & TS Generator', desc: 'Format, validate, minify JSON, and generate TypeScript interfaces.', icon: FileJson, badge: 'Developer', href: '/tools/json-formatter' },
  { id: 'base64', name: 'Base64 Encoder & Decoder', desc: 'Encode and decode Base64 strings, or convert image files to Data URLs.', icon: FileCode, badge: 'Developer', href: '/tools/base64' },
  { id: 'jwt', name: 'JWT Token Inspector', desc: 'Safely decode headers, payloads, and check expiration claims locally.', icon: KeyRound, badge: 'Developer', href: '/tools/jwt' },
  { id: 'hash-generator', name: 'UUID v4 Generator', desc: 'Generate cryptographically unique v4 UUID strings instantly.', icon: Hash, badge: 'Developer', href: '/tools/hash-generator' },
  { id: 'flexbox', name: 'Flexbox & Grid Builder', desc: 'Interactive visual playground to quickly generate Flexbox and Grid CSS.', icon: LayoutGrid, badge: 'Design', href: '/tools/flexbox' },
  { id: 'glassmorphism', name: 'Glassmorphism Generator', desc: 'Create modern frosted-glass CSS code with real-time preview.', icon: Sparkles, badge: 'Design', href: '/tools/glassmorphism' },
  { id: 'color-studio', name: 'Gradient & Color Studio', desc: 'Generate multi-angle CSS linear gradients and copy raw CSS.', icon: Palette, badge: 'Design', href: '/tools/color-studio' },
  { id: 'diff-checker', name: 'Text & Code Diff Checker', desc: 'Compare two text or code snippets side-by-side to highlight changes.', icon: FileDiff, badge: 'Utility', href: '/tools/diff-checker' },
  { id: 'markdown-studio', name: 'Markdown Editor', desc: 'Write and edit clean Markdown documents directly in browser.', icon: FileText, badge: 'Utility', href: '/tools/markdown-studio' },
  { id: 'text-converter', name: 'Text & Case Converter', desc: 'Convert text case, count words, characters, and reading time.', icon: Type, badge: 'Utility', href: '/tools/text-converter' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-[#0d1322] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Code2 size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">DevKit Tools</h1>
            <p className="text-xs text-slate-400 mt-0.5">10 Free Client-Side Utilities</p>
          </div>
        </div>
        <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full font-mono">
          AdSense Ready
        </span>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 space-y-6">
        <div className="text-center space-y-2 py-6">
          <h2 className="text-3xl font-extrabold text-white">10 Lightning-Fast Developer & Design Tools</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Free client-side browser utilities designed to make your web workflow faster. No data leaves your device.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.id} href={tool.href} className="group p-5 rounded-2xl border border-slate-800 bg-[#111827] hover:border-blue-500/50 hover:bg-[#162032] transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {tool.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">{tool.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{tool.desc}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-1 text-xs font-medium text-blue-400">
                  <span>Launch Tool</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-slate-800 bg-[#0d1322] px-6 py-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 DevKit Tools. All rights reserved.</p>
        <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
      </footer>
    </div>
  );
}
