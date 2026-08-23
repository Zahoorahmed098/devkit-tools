import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import AiChat from '@/components/AiChat';

export default function HomePage() {
  const tools = [
    { title: 'Base64 Encoder/Decoder', desc: 'Encode and decode Base64 strings or binary files instantly.', href: '/tools/base64', category: 'Encoding & Security' },
    { title: 'Color Studio', desc: 'Color picker, palette generator, and HEX/RGB/HSL converter.', href: '/tools/color-studio', category: 'Design & UI' },
    { title: 'Code Compiler', desc: 'Execute multi-language code snippets safely in-browser.', href: '/tools/compiler', category: 'Developer Tools' },
    { title: 'Diff Checker', desc: 'Compare two text files or code blocks to highlight line diffs.', href: '/tools/diff-checker', category: 'Text & Formatting' },
    { title: 'Flexbox Playground', desc: 'Interactive CSS Flexbox visualizer and code generator.', href: '/tools/flexbox', category: 'Design & UI' },
    { title: 'Glassmorphism Generator', desc: 'Design modern frosted glass UI CSS backdrop effects.', href: '/tools/glassmorphism', category: 'Design & UI' },
    { title: 'Hash Generator', desc: 'Generate cryptographic MD5, SHA-1, SHA-256 hashes.', href: '/tools/hash-generator', category: 'Encoding & Security' },
    { title: 'JSON Studio & Formatter', desc: 'Format, validate, minify JSON, and generate TypeScript types.', href: '/tools/json-formatter', category: 'Developer Tools' },
    { title: 'JWT Decoder', desc: 'Decode and inspect JWT headers, payload claims, and expiry.', href: '/tools/jwt', category: 'Encoding & Security' },
    { title: 'Markdown Studio', desc: 'Live side-by-side Markdown editor with rich HTML preview.', href: '/tools/markdown-studio', category: 'Text & Formatting' },
    { title: 'Image to Text (OCR)', desc: 'Extract clean readable text from image files directly in-browser.', href: '/tools/ocr', category: 'Text & Formatting' },
    { title: 'Text Case Converter', desc: 'Transform text to camelCase, snake_case, UPPERCASE, and more.', href: '/tools/text-converter', category: 'Text & Formatting' },
  ];

  const usageGuide = [
    { name: '1. Base64 Encoder / Decoder', detail: 'Convert plain text into RFC 4648 standard Base64 representation or decode incoming API payloads without sending data to a remote server.' },
    { name: '2. Color Studio & Palette Generator', detail: 'Inspect color spaces in HEX, RGB, and HSL. Generate harmonic color schemes and copy responsive Tailwind CSS color utility classes.' },
    { name: '3. Browser Code Compiler', detail: 'Test isolated JavaScript, Python, or HTML execution blocks locally inside a sandbox without needing local CLI environments.' },
    { name: '4. Code & Text Diff Checker', detail: 'Side-by-side visual comparison tool highlighting insertions, deletions, and inline string modifications between source files.' },
    { name: '5. CSS Flexbox Playground', detail: 'Manipulate flex direction, alignment, gap spacing, and justify options visually while producing production-ready CSS snippet output.' },
    { name: '6. Glassmorphism Design Suite', detail: 'Tailor UI backdrop blur, translucency, border alpha channels, and box shadow parameters for modern web design frameworks.' },
    { name: '7. Cryptographic Hash Generator', detail: 'Calculate non-reversible cryptographic checksums including MD5, SHA-1, SHA-256, and SHA-512 for data integrity checks.' },
    { name: '8. JSON Studio & Type Generator', detail: 'Clean up unformatted JSON payloads, validate syntax tree structures, compress output size, and convert JSON schema directly into TypeScript interfaces.' },
    { name: '9. JWT Inspector & Payload Decoder', detail: 'Unpack JSON Web Token claims, examine signature standard headers, and audit expiration timestamps locally for auth debugging.' },
    { name: '10. Markdown Studio & Editor', detail: 'Compose documentation using standard CommonMark rules with instantaneous HTML live rendering and dark theme syntax highlighting.' },
    { name: '11. Optical Character Recognition (OCR)', detail: 'Upload image files (.png, .jpg, .webp) to parse and extract textual content locally using browser-based client Tesseract processing.' },
    { name: '12. Text Case Transformation Tool', detail: 'Normalize variable formatting across programming conventions: camelCase, PascalCase, kebab-case, snake_case, CONSTANT_CASE, and Title Case.' },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 relative pb-24">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          DevKit <span className="text-blue-500">Tools</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          High-performance, client-side developer utilities and integrated AI diagnostic assistant.
        </p>
      </div>

      <AdBanner />

      {/* Professional Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="p-6 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500 transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-800 text-blue-400 border border-slate-700">
                {tool.category}
              </span>
              <svg className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {tool.title}
            </h2>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">{tool.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <AdBanner />
      </div>

      {/* Comprehensive Tool Documentation & Guidance for AdSense */}
      <section className="mt-16 border-t border-slate-800 pt-10 text-slate-300 space-y-10">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">DevKit Developer Utilities Overview</h2>
          <p className="text-slate-400 leading-relaxed">
            DevKit Tools offers software developers, database administrators, and designers an all-in-one suite of client-side diagnostic utilities. Every string operation, code execution sandbox, and image parsing routine occurs within your web browser context to prevent sensitive access credentials or confidential payload logs from hitting third-party servers.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6">Detailed Tool Instructions & Use Cases</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {usageGuide.map((guide) => (
              <div key={guide.name} className="p-5 bg-slate-900 rounded-xl border border-slate-800">
                <h4 className="text-md font-semibold text-blue-400 mb-2">{guide.name}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{guide.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AiChat />
    </main>
  );
}
