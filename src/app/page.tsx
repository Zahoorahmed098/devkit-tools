import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import AiChat from '@/components/AiChat';

export default function HomePage() {
  const toolsData = [
    {
      num: '1',
      title: 'Base64 Encoder / Decoder',
      category: 'Encoding & Security',
      desc: 'Convert text or file payloads into standard Base64 format and decode encoded strings in real-time.',
      href: '/tools/base64',
      overview: 'Base64 encoding converts binary data into an ASCII string format. This tool is essential when transferring data over channels that are designed to handle textual content, such as embedding inline assets in CSS or transmitting credentials in API authorization headers.',
      howToUse: 'Paste your raw text or upload a binary file into the input pane. Click "Encode" to transform it into a Base64 string, or paste an encoded string and click "Decode" to retrieve original raw data.',
      features: 'Handles UTF-8 character sets, supports image/file conversions, and processes data entirely client-side without remote storage.'
    },
    {
      num: '2',
      title: 'Color Studio & Palette Tool',
      category: 'Design & UI',
      desc: 'Inspect colors in HEX, RGB, HSL, generate accessible UI color palettes, and copy CSS utility variables.',
      href: '/tools/color-studio',
      overview: 'Color Studio simplifies web color selection, palette creation, and format conversion across modern CSS color spaces including HEX, RGB, HSL, and Tailwind CSS palette classes.',
      howToUse: 'Select a primary color using the interactive color wheel or enter standard HEX/RGB codes. Adjust lightness, saturation, and hue sliders to inspect full shade gradients.',
      features: 'Provides real-time WCAG color contrast checks, complementary color suggestions, and instant one-click CSS copy shortcuts.'
    },
    {
      num: '3',
      title: 'Browser Code Compiler',
      category: 'Developer Tools',
      desc: 'Run JavaScript, Python, and HTML snippets safely inside a sandboxed client-side execution container.',
      href: '/tools/compiler',
      overview: 'An isolated client-side execution environment designed for testing rapid algorithms, isolated functions, and lightweight script snippets without opening local CLI terminals.',
      howToUse: 'Choose your desired language runtime (JavaScript, Python via Pyodide, or HTML/JS web preview). Input your code into the syntax editor and press "Run Code" to view console output.',
      features: 'Displays execution logs, runtime error traces, and execution time metrics directly inside a dedicated output terminal widget.'
    },
    {
      num: '4',
      title: 'Text & Code Diff Checker',
      category: 'Text & Formatting',
      desc: 'Compare two text files line-by-line to instantly identify additions, deletions, and character updates.',
      href: '/tools/diff-checker',
      overview: 'The Diff Checker inspects two separate text blocks side-by-side to detect structural discrepancies, character edits, missing lines, and code refactoring variations.',
      howToUse: 'Paste the original source text into the left pane and the modified text into the right pane. The visual engine automatically highlights additions in green and deletions in red.',
      features: 'Supports unified inline views, split side-by-side views, white-space ignoring options, and syntax-aware code comparison.'
    },
    {
      num: '5',
      title: 'CSS Flexbox Playground',
      category: 'Design & UI',
      desc: 'Interactively configure CSS flex containers, preview element alignment, and copy ready-to-use CSS rules.',
      href: '/tools/flexbox',
      overview: 'A visual CSS flex layout builder designed to quickly prototype web component layouts without needing manual trial-and-error edits inside browser inspection tools.',
      howToUse: 'Use control toggles to adjust flex-direction, justify-content, align-items, flex-wrap, and item gap spacing. Observe real-time DOM updates inside the visual canvas.',
      features: 'Generates clean, production-ready modern CSS code blocks ready to be pasted directly into stylesheet files.'
    },
    {
      num: '6',
      title: 'Glassmorphism UI Generator',
      category: 'Design & UI',
      desc: 'Design modern frosted glass UI components with adjustable blur, transparency, border, and shadow controls.',
      href: '/tools/glassmorphism',
      overview: 'Glassmorphism creates translucent, frosted glass UI elements featuring modern background blur, soft borders, and subtle drop shadows popular in modern app designs.',
      howToUse: 'Adjust sliders for backdrop blur intensity, surface opacity, background color tint, border thickness, and shadow depth. Copy the generated CSS snippet.',
      features: 'Provides instant real-time visual previews over varied backdrop wallpaper presets to verify visibility and contrast.'
    },
    {
      num: '7',
      title: 'Cryptographic Hash Generator',
      category: 'Encoding & Security',
      desc: 'Compute MD5, SHA-1, SHA-256, and SHA-512 hashes for data integrity verification and cryptographic checks.',
      href: '/tools/hash-generator',
      overview: 'Generates non-reversible cryptographic digest hashes designed to verify data integrity, validate file downloads, and analyze password hashing configurations.',
      howToUse: 'Enter any string payload into the text input area. The engine immediately computes multiple hash variants simultaneously across MD5, SHA-1, SHA-256, and SHA-512 standards.',
      features: 'Features one-click hash copying, zero-server retention, and continuous live hashing upon keyboard input.'
    },
    {
      num: '8',
      title: 'JSON Studio & Formatter',
      category: 'Developer Tools',
      desc: 'Format, validate, minify complex JSON strings and auto-generate clean TypeScript interfaces.',
      href: '/tools/json-formatter',
      overview: 'A JSON editing and transformation suite that validates syntax, formats unorganized payloads into readable tree views, minifies output sizes, and exports TypeScript types.',
      howToUse: 'Paste raw JSON into the editor. Select "Prettify" to format whitespace, "Minify" to strip spacing, or "Generate Types" to output equivalent TypeScript interface structures.',
      features: 'Detailed line-number syntax error reporting, collapsible tree nodes, and valid schema checking.'
    },
    {
      num: '9',
      title: 'JWT Decoder & Inspector',
      category: 'Encoding & Security',
      desc: 'Decode JSON Web Token headers, inspect payload claims, check expiration dates, and verify structure.',
      href: '/tools/jwt',
      overview: 'Decodes JSON Web Tokens (JWT) into readable JSON structures without revealing sensitive security key tokens to third-party verification servers.',
      howToUse: 'Paste an encoded JWT string into the token input box. The tool splits the token string into its standard Header, Payload claims, and Signature verification structures.',
      features: 'Highlights claims parameters, decodes Unix epoch timestamps into human-readable date formats, and alerts on token expiration state.'
    },
    {
      num: '10',
      title: 'Markdown Studio & Live Preview',
      category: 'Text & Formatting',
      desc: 'Write CommonMark documentation with a split-screen live HTML rendered preview and syntax highlighting.',
      href: '/tools/markdown-studio',
      overview: 'A Markdown documentation editor designed for drafting GitHub documentation, README files, blog articles, and formatted technical notes with real-time rendering.',
      howToUse: 'Type standard CommonMark markup into the raw editor pane on the left side. The right pane instantly updates to display rendered HTML elements, images, and tables.',
      features: 'Supports code syntax highlighting, table generation, checklist rendering, and raw HTML export options.'
    },
    {
      num: '11',
      title: 'Image to Text (OCR)',
      category: 'Text & Formatting',
      desc: 'Extract plain readable text from images, photos, and scanned documents locally in your browser.',
      href: '/tools/ocr',
      overview: 'Employs client-side optical character recognition engine technology to scan image files and extract embedded printed text into copyable raw text strings.',
      howToUse: 'Drag and drop an image file (.png, .jpeg, .webp) into the upload zone. Click "Extract Text" to run OCR processing and inspect extracted results in the output pane.',
      features: 'Client-side processing guarantees document privacy, multi-language detection support, and easy one-click clipboard copying.'
    },
    {
      num: '12',
      title: 'Text Case Converter',
      category: 'Text & Formatting',
      desc: 'Transform text formatting between camelCase, PascalCase, snake_case, kebab-case, and UPPERCASE.',
      href: '/tools/text-converter',
      overview: 'Standardizes string conventions across varied software engineering naming formats, database naming styles, and content copywriting standards.',
      howToUse: 'Paste or type source text into the input field. Click target formatting buttons such as "camelCase", "snake_case", "kebab-case", "PascalCase", or "UPPERCASE" to convert.',
      features: 'Preserves string line breaks, handles multi-line bulk lists, provides word/character counts, and offers instant output copying.'
    }
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 relative pb-24 space-y-8">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          DevKit <span className="text-blue-500">Tools</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          High-performance, client-side developer utilities with integrated AI diagnostic assistant and step-by-step documentation.
        </p>
      </div>

      <AdBanner />

      {/* Each Tool with its OWN Detailed Manual Directly Beneath It */}
      <div className="space-y-10 mt-6">
        {toolsData.map((tool) => (
          <div key={tool.num} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 hover:border-blue-500/50 transition-all">
            {/* Tool Header Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-blue-600 text-white font-extrabold text-sm shadow-md">
                  {tool.num}
                </span>
                <h2 className="text-2xl font-bold text-white">{tool.title}</h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-blue-400 border border-slate-700">
                  {tool.category}
                </span>
                <Link
                  href={tool.href}
                  className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center gap-2"
                >
                  Open Tool
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <p className="text-slate-300 font-medium">{tool.desc}</p>

            {/* Instruction Manual / Documentation Directly Under the Tool */}
            <div className="bg-slate-950/70 rounded-xl p-5 border border-slate-800/80 space-y-3 text-sm text-slate-300 mt-4">
              <h3 className="text-blue-400 font-bold text-base border-b border-slate-800 pb-2">
                📖 Instruction Manual & Usage Guide
              </h3>
              <p className="leading-relaxed">
                <strong className="text-white">Overview: </strong>
                {tool.overview}
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">How to Use: </strong>
                {tool.howToUse}
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">Key Features: </strong>
                {tool.features}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <AdBanner />
      </div>

      <AiChat />
    </main>
  );
}
