import Link from 'next/link';

const tools = [
  { id: '1', name: 'Base64 Encoder / Decoder', desc: 'Convert text or binary data into Base64 format and decode encoded strings in real-time.', cat: 'Encoding & Security' },
  { id: '2', name: 'JSON Prettifier & Validator', desc: 'Format, validate, and minify complex JSON schemas with error highlighting.', cat: 'Formatting & Data' },
  { id: '3', name: 'JWT Debugger & Decoder', desc: 'Decode JSON Web Tokens locally to inspect header, payload, and signature contents.', cat: 'Encoding & Security' },
  { id: '4', name: 'Cryptographic Hash Generator', desc: 'Generate secure SHA-256, SHA-512, and MD5 hashes directly in browser memory.', cat: 'Security' },
  { id: '5', name: 'URL Encoder / Decoder', desc: 'Safely encode special characters for URI query parameters and decode URL strings.', cat: 'Encoding' },
  { id: '6', name: 'CSS Flexbox / Grid Builder', desc: 'Interactive visual builder for generating responsive CSS layout code.', cat: 'Frontend' },
  { id: '7', name: 'Markdown Live Renderer', desc: 'Write raw Markdown and preview rendered HTML output side-by-side.', cat: 'Content' },
  { id: '8', name: 'Text Diff Checker', desc: 'Compare two blocks of text or code to highlight insertions, deletions, and line changes.', cat: 'Debugging' },
  { id: '9', name: 'Regex Tester & Matcher', desc: 'Build and validate regular expression patterns against test strings with regex breakdown.', cat: 'Debugging' },
  { id: '10', name: 'Color Code Converter', desc: 'Convert color variables between HEX, RGB, HSL, and Tailwind color scales.', cat: 'Frontend' },
  { id: '11', name: 'Client-Side OCR Tool', desc: 'Extract plain text from uploaded images using local WebAssembly optical character recognition.', cat: 'Utilities' },
  { id: '12', name: 'UUID v4 Generator', desc: 'Generate cryptographically secure random Universally Unique Identifiers (UUIDs).', cat: 'Utilities' },
];

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <section className="text-center space-y-3 pt-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          DevKit <span className="text-blue-500">Tools</span> Platform
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          High-performance, client-side developer utilities with zero-server data transfer and browser-native processing.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-white border-l-4 border-blue-500 pl-3">
          Interactive Developer Utilities Suite
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <div key={tool.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700 transition">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/40">
                    {tool.cat}
                  </span>
                  <span className="text-xs font-mono text-slate-500">#{tool.id}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{tool.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tool.desc}</p>
              </div>
              <button className="mt-4 w-full bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 font-medium text-xs py-2 rounded-lg transition">
                Open Utility
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Why Use DevKit Tools for Software Development?</h2>
        <div className="space-y-3 text-xs text-slate-300">
          <p>
            <strong className="text-white">🔒 100% Client-Side Privacy:</strong> Unlike traditional web tools that upload payloads, API keys, and database strings to remote servers, DevKit Tools executes entirely via browser Web APIs and local JavaScript. Your data never leaves your local device.
          </p>
          <p>
            <strong className="text-white">⚡ Instant Execution Speeds:</strong> Eliminating network requests ensures instant output generation, zero latency, and seamless offline functionality.
          </p>
        </div>
      </section>
    </main>
  );
}
