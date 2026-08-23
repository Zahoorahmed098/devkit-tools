import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import AiChat from '@/components/AiChat';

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
    <main className="max-w-6xl mx-auto px-4 py-8 relative pb-24">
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

      {/* AdSense SEO & Documentation Content Section */}
      <section className="mt-16 border-t border-slate-800 pt-10 text-slate-300 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">About DevKit Tools</h2>
          <p className="text-slate-400 leading-relaxed">
            DevKit Tools is a comprehensive suite of browser-native developer utilities designed for software engineers, frontend developers, and data analysts. All conversions, formatting, and string manipulation happen locally inside your browser session to ensure total security and zero data exposure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">How to Use DevKit Utilities</h3>
            <ul className="list-disc list-inside text-slate-400 text-sm space-y-2">
              <li>Select any developer tool from the grid above (e.g., Base64, JSON Studio, or OCR).</li>
              <li>Input your raw string, file payload, or code block directly into the editor pane.</li>
              <li>Use the DevKit AI Assistant widget in the bottom-right corner to explain code errors or debug output instantly.</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Privacy & Client-Side Security</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We prioritize developer data privacy. Unlike traditional remote API formatters, your raw payloads, JWT tokens, and uploaded images remain entirely within your browser memory and are never persisted on external storage servers.
            </p>
          </div>
        </div>
      </section>

      {/* AI Assistant Floating Widget */}
      <AiChat />
    </main>
  );
}
