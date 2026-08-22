import Link from 'next/link';
import AdBanner from '@/components/AdBanner';

export default function HomePage() {
  const tools = [
    { title: 'Base64 Encoder/Decoder', desc: 'Encode and decode Base64 strings or files instantly.', href: '/tools/base64', icon: '🔑' },
    { title: 'Color Studio', desc: 'Color picker, palette generator, and format converter.', href: '/tools/color-studio', icon: '🎨' },
    { title: 'Code Compiler', desc: 'Execute multi-language code snippets safely in-browser.', href: '/tools/compiler', icon: '⚡' },
    { title: 'Diff Checker', desc: 'Compare two text files or code blocks for differences.', href: '/tools/diff-checker', icon: '🔍' },
    { title: 'Flexbox Playground', desc: 'Interactive CSS Flexbox visualizer and generator.', href: '/tools/flexbox', icon: '📐' },
    { title: 'Glassmorphism Generator', desc: 'Design modern frosted glass UI CSS effects.', href: '/tools/glassmorphism', icon: '✨' },
    { title: 'Hash Generator', desc: 'Generate secure MD5, SHA-1, SHA-256 hashes.', href: '/tools/hash-generator', icon: '🔒' },
    { title: 'JSON Studio & Formatter', desc: 'Format, validate, minify JSON, and generate TS types.', href: '/tools/json-formatter', icon: '⚙️' },
    { title: 'JWT Decoder', desc: 'Decode and inspect JWT headers, payload, and expiry.', href: '/tools/jwt', icon: '🛡️' },
    { title: 'Markdown Studio', desc: 'Live side-by-side Markdown editor with rich preview.', href: '/tools/markdown-studio', icon: '📝' },
    { title: 'Image to Text (OCR)', desc: 'Extract clean text from image files directly in-browser.', href: '/tools/ocr', icon: '📷' },
    { title: 'Text Case Converter', desc: 'Transform text to camelCase, snake_case, UPPERCASE, etc.', href: '/tools/text-converter', icon: '🔤' },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          DevKit <span className="text-blue-500">Tools</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Fast, secure, client-side developer utilities and AI Assistant.
        </p>
      </div>

      {/* Top Ad Placement */}
      <AdBanner />

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="p-6 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500 transition-colors group"
          >
            <div className="text-3xl mb-3">{tool.icon}</div>
            <h2 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
              {tool.title}
            </h2>
            <p className="text-slate-400 text-sm mt-2">{tool.desc}</p>
          </Link>
        ))}
      </div>

      {/* Bottom Ad Placement */}
      <div className="mt-12">
        <AdBanner />
      </div>
    </main>
  );
}
