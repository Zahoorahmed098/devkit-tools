import Link from 'next/link';

const toolsList = [
  { 
    id: '1', 
    name: 'Tool #1: Base64 Encoder & Decoder', 
    cat: 'Encoding & Security', 
    desc: 'Convert text or binary data into standard Base64 format and decode encoded strings in real-time.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Base64 Encoder and Decoder utility converts raw text string inputs into standard Base64 ASCII sequences and reverses encoded payloads back into plain readable text. Operating entirely client-side via native browser btoa() and atob() Web APIs, this tool guarantees zero network transmission of sensitive strings or credentials. \n\nTo use this utility, toggle between Encode and Decode modes using the mode buttons above the input field, paste your target string payload into the terminal box, and click execute to instantly generate formatted output.' 
  },
  { 
    id: '2', 
    name: 'Tool #2: JSON Prettifier & Validator', 
    cat: 'Formatting & Data', 
    desc: 'Format, validate, and minify complex JSON schemas with error highlighting.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The JSON Prettifier and Validator parses unformatted, compressed, or minified JSON inputs to validate structural syntax and organize data hierarchies. Selecting Prettify automatically formats payloads with clean 2-space indentation, while Minify condenses objects into single-line strings for production payloads. \n\nSyntax errors and unexpected tokens are caught instantly by browser JSON parsing engines, ensuring robust schema validation before backend integration.' 
  },
  { 
    id: '3', 
    name: 'Tool #3: JWT Debugger & Decoder', 
    cat: 'Encoding & Security', 
    desc: 'Decode JSON Web Tokens locally to inspect header, payload, and signature contents.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The JWT Debugger splits standard three-part JSON Web Tokens (Header.Payload.Signature) separated by periods. It decodes the Base64Url-encoded header and payload segments into formatted JSON objects for inspection. \n\nBecause decoding occurs entirely within local browser memory, secret keys and user authentication claims never cross network transmission lines.' 
  },
  { 
    id: '4', 
    name: 'Tool #4: Cryptographic Hash Generator', 
    cat: 'Security', 
    desc: 'Generate secure SHA-256, SHA-512, and MD5 hashes directly in browser memory.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Cryptographic Hash Generator calculates deterministic cryptographic message digests for text strings using high-performance Web Crypto subtle digest APIs. Select between SHA-256 and SHA-512 algorithms to produce hexadecimal checksum hashes suitable for data integrity verification and cryptographic token tracking.' 
  },
  { 
    id: '5', 
    name: 'Tool #5: URL Encoder & Decoder', 
    cat: 'Encoding', 
    desc: 'Safely encode special characters for URI query parameters and decode URL strings.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The URL Encoder and Decoder translates reserved URI characters (such as spaces, ampersands, slashes, and question marks) into percent-encoded entities or restores encoded strings back into clean query parameters. Essential for constructing robust REST API query strings and debugging redirect URIs.' 
  },
  { 
    id: '6', 
    name: 'Tool #6: CSS Flexbox / Grid Builder', 
    cat: 'Frontend', 
    desc: 'Interactive visual builder for generating responsive CSS layout code.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The CSS Flexbox and Grid Builder generates modern layout boilerplate code and Tailwind CSS utility class combinations. Input container properties to instantly inspect structural markup templates and copy production-ready layout classes for responsive web designs.' 
  },
  { 
    id: '7', 
    name: 'Tool #7: Markdown Live Renderer', 
    cat: 'Content', 
    desc: 'Write raw Markdown and preview rendered HTML output side-by-side.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Markdown Live Renderer parses raw Markdown syntax including headers, bold text, lists, and inline code blocks into styled HTML element structures in real-time. Ideal for drafting documentation files and testing markdown formatting on mobile viewports.' 
  },
  { 
    id: '8', 
    name: 'Tool #8: Text Diff Checker', 
    cat: 'Debugging', 
    desc: 'Compare two blocks of text or code to highlight insertions, deletions, and line changes.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Text Diff Checker analyzes text blocks line-by-line to evaluate character counts, total line numbers, and formatting variances between file versions, configuration patches, or source code snippets.' 
  },
  { 
    id: '9', 
    name: 'Tool #9: Regex Tester & Matcher', 
    cat: 'Debugging', 
    desc: 'Build and validate regular expression patterns against test strings with regex breakdown.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Regex Tester evaluates regular expression search patterns against sample text strings in real-time. It extracts matching instances, validates pattern syntax, and highlights captured groups for robust string manipulation.' 
  },
  { 
    id: '10', 
    name: 'Tool #10: Color Code Converter', 
    cat: 'Frontend', 
    desc: 'Convert color variables between HEX, RGB, HSL, and Tailwind color scales.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Color Code Converter translates color variables between Hexadecimal, RGB, and HSL values while automatically mapping matching Tailwind CSS palette utility classes for rapid frontend styling.' 
  },
  { 
    id: '11', 
    name: 'Tool #11: Client-Side OCR Tool', 
    cat: 'Utilities', 
    desc: 'Extract plain text from uploaded images using local WebAssembly optical character recognition.', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The Client-Side OCR Tool processes image buffers to extract clean text payloads directly within local browser memory without uploading sensitive screenshots to external servers.' 
  },
  { 
    id: '12', 
    name: 'Tool #12: UUID v4 Generator', 
    cat: 'Utilities', 
    desc: 'Generate cryptographically secure random Universally Unique Identifiers (UUIDs).', 
    manualTitle: 'Comprehensive Instruction Manual & Technical Specifications',
    manualText: 'The UUID v4 Generator produces RFC-4122 compliant version-4 Universally Unique Identifiers using cryptographically secure random number generator Web APIs. Perfect for generating unique database primary keys and session tokens.' 
  },
];

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      <section className="text-center space-y-4 pt-6 bg-gradient-to-b from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <span className="text-xs font-mono font-semibold text-blue-400 bg-blue-950/80 px-3 py-1.5 rounded-full border border-blue-800/50">
          PROPRIETARY DEVELOPER SUITE // 12 MODULES
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          DevKit <span className="text-blue-500">Tools</span> Platform
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
          High-performance, client-side developer utilities featuring zero-server data transfer, integrated AI diagnostic assistance powered by Gemini vision models, and exhaustive technical documentation manuals.
        </p>
      </section>

      <section className="space-y-8">
        <div className="border-l-4 border-blue-500 pl-4">
          <h2 className="text-xl font-bold text-white">Interactive Developer Utilities Suite (#1 - #12)</h2>
          <p className="text-xs text-slate-400 mt-1">Select any module below to launch the dedicated execution terminal and review full technical documentation.</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {toolsList.map((tool) => (
            <div key={tool.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl hover:border-slate-700 transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950 px-3 py-1 rounded-lg border border-blue-800/60">
                      Module #{tool.id}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1 rounded-lg">
                      {tool.cat}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{tool.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-300">{tool.desc}</p>
                </div>

                <Link
                  href={`/tools/${tool.id}`}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-3 rounded-xl transition text-center shadow-lg flex-shrink-0"
                >
                  Launch Terminal →
                </Link>
              </div>

              {/* Large, Professional Embedded Manual */}
              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-inner">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                  <span>📖</span> {tool.manualTitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line font-normal">
                  {tool.manualText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4 text-center">
        <h2 className="text-lg font-bold text-white">Production-Ready Software Architecture</h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          All twelve utilities execute instantly inside browser memory with zero network overhead, supported by local Web Crypto and optical character recognition pipelines.
        </p>
      </section>
    </main>
  );
}
