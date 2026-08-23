import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import AiChat from '@/components/AiChat';

export default function HomePage() {
  const tools = [
    { num: '1', title: 'Base64 Encoder / Decoder', desc: 'Convert text or file payloads into standard Base64 format and decode encoded strings in real-time.', href: '/tools/base64', category: 'Encoding & Security' },
    { num: '2', title: 'Color Studio & Palette Tool', desc: 'Inspect colors in HEX, RGB, HSL, generate accessible UI color palettes, and copy CSS utility variables.', href: '/tools/color-studio', category: 'Design & UI' },
    { num: '3', title: 'Browser Code Compiler', desc: 'Run JavaScript, Python, and HTML snippets safely inside a sandboxed client-side execution container.', href: '/tools/compiler', category: 'Developer Tools' },
    { num: '4', title: 'Text & Code Diff Checker', desc: 'Compare two text files line-by-line to instantly identify additions, deletions, and character updates.', href: '/tools/diff-checker', category: 'Text & Formatting' },
    { num: '5', title: 'CSS Flexbox Playground', desc: 'Interactively configure CSS flex containers, preview element alignment, and copy ready-to-use CSS rules.', href: '/tools/flexbox', category: 'Design & UI' },
    { num: '6', title: 'Glassmorphism UI Generator', desc: 'Design modern frosted glass UI components with adjustable blur, transparency, border, and shadow controls.', href: '/tools/glassmorphism', category: 'Design & UI' },
    { num: '7', title: 'Cryptographic Hash Generator', desc: 'Compute MD5, SHA-1, SHA-256, and SHA-512 hashes for data integrity verification and cryptographic checks.', href: '/tools/hash-generator', category: 'Encoding & Security' },
    { num: '8', title: 'JSON Studio & Formatter', desc: 'Format, validate, minify complex JSON strings and auto-generate clean TypeScript interfaces.', href: '/tools/json-formatter', category: 'Developer Tools' },
    { num: '9', title: 'JWT Decoder & Inspector', desc: 'Decode JSON Web Token headers, inspect payload claims, check expiration dates, and verify structure.', href: '/tools/jwt', category: 'Encoding & Security' },
    { num: '10', title: 'Markdown Studio & Live Preview', desc: 'Write CommonMark documentation with a split-screen live HTML rendered preview and syntax highlighting.', href: '/tools/markdown-studio', category: 'Text & Formatting' },
    { num: '11', title: 'Image to Text (OCR)', desc: 'Extract plain readable text from images, photos, and scanned documents locally in your browser.', href: '/tools/ocr', category: 'Text & Formatting' },
    { num: '12', title: 'Text Case Converter', desc: 'Transform text formatting between camelCase, PascalCase, snake_case, kebab-case, and UPPERCASE.', href: '/tools/text-converter', category: 'Text & Formatting' },
  ];

  const fullManuals = [
    {
      id: '1',
      title: '1. Base64 Encoder / Decoder Instruction Manual',
      overview: 'Base64 encoding converts binary data into an ASCII string format. This tool is essential when transferring data over channels that are designed to handle textual content, such as embedding inline assets in CSS or transmitting credentials in API authorization headers.',
      howToUse: 'Paste your raw text or upload a binary file into the input pane. Click "Encode" to transform it into a Base64 string, or paste an encoded string and click "Decode" to retrieve original raw data.',
      features: 'Handles UTF-8 character sets, supports image/file conversions, and processes data entirely client-side without remote storage.'
    },
    {
      id: '2',
      title: '2. Color Studio & Palette Generator Instruction Manual',
      overview: 'Color Studio simplifies web color selection, palette creation, and format conversion across modern CSS color spaces including HEX, RGB, HSL, and Tailwind CSS palette classes.',
      howToUse: 'Select a primary color using the interactive color wheel or enter standard HEX/RGB codes. Adjust lightness, saturation, and hue sliders to inspect full shade gradients.',
      features: 'Provides real-time WCAG color contrast checks, complementary color suggestions, and instant one-click CSS copy shortcuts.'
    },
    {
      id: '3',
      title: '3. Browser Code Compiler Instruction Manual',
      overview: 'An isolated client-side execution environment designed for testing rapid algorithms, isolated functions, and lightweight script snippets without opening local CLI terminals.',
      howToUse: 'Choose your desired language runtime (JavaScript, Python via Pyodide, or HTML/JS web preview). Input your code into the syntax editor and press "Run Code" to view console output.',
      features: 'Displays execution logs, runtime error traces, and execution time metrics directly inside a dedicated output terminal widget.'
    },
    {
      id: '4',
      title: '4. Text & Code Diff Checker Instruction Manual',
      overview: 'The Diff Checker inspects two separate text blocks side-by-side to detect structural discrepancies, character edits, missing lines, and code refactoring variations.',
      howToUse: 'Paste the original source text into the left pane and the modified text into the right pane. The visual engine automatically highlights additions in green and deletions in red.',
      features: 'Supports unified inline views, split side-by-side views, white-space ignoring options, and syntax-aware code comparison.'
    },
    {
      id: '5',
      title: '5. CSS Flexbox Playground Instruction Manual',
      overview: 'A visual CSS flex layout builder designed to quickly prototype web component layouts without needing manual trial-and-error edits inside browser inspection tools.',
      howToUse: 'Use control toggles to adjust flex-direction, justify-content, align-items, flex-wrap, and item gap spacing. Observe real-time DOM updates inside the visual canvas.',
      features: 'Generates clean, production-ready modern CSS code blocks ready to be pasted directly into stylesheet files.'
    },
    {
      id: '6',
      title: '6. Glassmorphism UI Generator Instruction Manual',
      overview: 'Glassmorphism creates translucent, frosted glass UI elements featuring modern background blur, soft borders, and subtle drop shadows popular in modern app designs.',
      howToUse: 'Adjust sliders for backdrop blur intensity, surface opacity, background color tint, border thickness, and shadow depth. Copy the generated CSS snippet.',
      features: 'Provides instant real-time visual previews over varied backdrop wallpaper presets to verify visibility and contrast.'
    },
    {
      id: '7',
      title: '7. Cryptographic Hash Generator Instruction Manual',
      overview: 'Generates non-reversible cryptographic digest hashes designed to verify data integrity, validate file downloads, and analyze password hashing configurations.',
      howToUse: 'Enter any string payload into the text input area. The engine immediately computes multiple hash variants simultaneously across MD5, SHA-1, SHA-256, and SHA-512 standards.',
      features: 'Features one-click hash copying, zero-server retention, and continuous live hashing upon keyboard input.'
    },
    {
      id: '8',
      title: '8. JSON Studio & Formatter Instruction Manual',
      overview: 'A JSON editing and transformation suite that validates syntax, formats unorganized payloads into readable tree views, minifies output sizes, and exports TypeScript types.',
      howToUse: 'Paste raw JSON into the editor. Select "Prettify" to format whitespace, "Minify" to strip spacing, or "Generate Types" to output equivalent TypeScript interface structures.',
      features: 'Detailed line-number syntax error reporting, collapsible tree nodes, and valid schema checking.'
    },
    {
      id: '9',
      title: '9. JWT Decoder & Inspector Instruction Manual',
      overview: 'Decodes JSON Web Tokens (JWT) into readable JSON structures without revealing sensitive security key tokens to third-party verification servers.',
      howToUse: 'Paste an encoded JWT string into the token input box. The tool splits the token string into its standard Header, Payload claims, and Signature verification structures.',
      features: 'Highlights claims parameters, decodes Unix epoch timestamps into human-readable date formats, and alerts on token expiration state.'
    },
    {
      id: '10',
      title: '10. Markdown Studio & Live Preview Instruction Manual',
      overview: 'A Markdown documentation editor designed for drafting GitHub documentation, README files, blog articles, and formatted technical notes with real-time rendering.',
      howToUse: 'Type standard CommonMark markup into the raw editor pane on the left side. The right pane instantly updates to display rendered HTML elements, images, and tables.',
      features: 'Supports code syntax highlighting, table generation, checklist rendering, and raw HTML export options.'
    },
    {
      id: '11',
      title: '11. Image to Text (OCR) Instruction Manual',
      overview: 'Employs client-side optical character recognition engine technology to scan image files and extract embedded printed text into copyable raw text strings.',
      howToUse: 'Drag and drop an image file (.png, .jpeg, .webp) into the upload zone. Click "Extract Text" to run OCR processing and inspect extracted results in the output pane.',
      features: 'Client-side processing guarantees document privacy, multi-language detection support, and easy one-click clipboard copying.'
    },
    {
      id: '12',
      title: '12. Text Case Converter Instruction Manual',
      overview: 'Standardizes string conventions across varied software engineering naming formats, database naming styles, and content copywriting standards.',
      howToUse: 'Paste or type source text into the input field. Click target formatting buttons such as "camelCase", "snake_case", "kebab-case", "PascalCase", or "UPPERCASE" to convert.',
      features: 'Preserves string line breaks, handles multi-line bulk lists, provides word/character counts, and offers instant output copying.'
    }
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 relative pb-24">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          DevKit <span className="text-blue-500">Tools</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          High-performance, client-side developer utilities and integrated AI diagnostic assistant.
        </p>
      </div>

      <AdBanner />

      {/* Grid displaying the 12 tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="p-6 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500 transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-600/20 text-blue-400 text-xs font-bold border border-blue-500/30">
                {tool.num}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-800 text-blue-400 border border-slate-700">
                {tool.category}
              </span>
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

      {/* Itemized Documentation Sections (1 through 12) */}
      <section className="mt-16 border-t border-slate-800 pt-10 text-slate-300 space-y-12">
        <div className="border-b border-slate-800 pb-6">
          <h2 className="text-3xl font-bold text-white mb-3">Comprehensive Developer Utilities Manual</h2>
          <p className="text-slate-400 leading-relaxed max-w-3xl">
            Detailed operational documentation and step-by-step usage guidelines for each tool available on DevKit Tools. All utilities operate entirely client-side inside your browser session to ensure security and zero data exposure.
          </p>
        </div>

        <div className="space-y-8">
          {fullManuals.map((item) => (
            <div key={item.id} className="p-6 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
              <h3 className="text-xl font-bold text-blue-400">{item.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed"><strong className="text-slate-100">Overview:</strong> {item.overview}</p>
              <p className="text-slate-300 text-sm leading-relaxed"><strong className="text-slate-100">How to Use:</strong> {item.howToUse}</p>
              <p className="text-slate-300 text-sm leading-relaxed"><strong className="text-slate-100">Key Features:</strong> {item.features}</p>
            </div>
          ))}
        </div>
      </section>

      <AiChat />
    </main>
  );
}
