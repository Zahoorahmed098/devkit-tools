export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-10 text-slate-300">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">About DevKit Tools</h1>
        <p className="text-slate-400 text-base mt-2">
          An open-access, browser-native utility platform engineered for software developers, system administrators, and security analysts.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">1. Core Engineering Philosophy</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          Modern web development workflows frequently demand rapid transformations: decoding JSON Web Tokens (JWTs), converting strings across casing formats, hashing passwords, generating CSS glassmorphism styles, or inspecting code diffs. However, using traditional online tools often introduces severe privacy risks, as third-party servers log inputs, API keys, or sensitive payload structures into database logs.
        </p>
        <p className="leading-relaxed text-sm sm:text-base">
          <strong>DevKit Tools</strong> was architected from the ground up to operate on a zero-server data transfer principle. Every utility on this platform executes directly in memory using standard browser Web APIs, client-side WebAssembly modules, and local JavaScript engines.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">2. Full Utility Ecosystem Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold text-lg">🔒 Encoding & Security Suite</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Includes real-time Base64 encoder/decoders, SHA-256 and MD5 hash generators, and JWT inspection modules. Decodes JSON payloads and verifies signature header structures locally.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold text-lg">⚙️ Code Execution & Syntax</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              In-browser JavaScript compilation, interactive diff-check string comparisons, and live Markdown studio rendering with full syntax highlighting.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold text-lg">🎨 UI Design & Layout Engines</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visual CSS Flexbox builder with interactive alignment preview and a Glassmorphism generator with customizable backdrop blur and transparency controls.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold text-lg">🤖 AI Assistance & OCR Scanning</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Equipped with DevKit AI assistant and client-side optical character recognition (OCR) to extract text directly from local image files without external cloud dependency.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">3. Platform Security & Data Integrity</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          We maintain strict adherence to Web Content Accessibility Guidelines (WCAG) and modern web security protocols. No client-side inputs are stored in cookies, localStorage, or remote telemetry endpoints, ensuring full compliance with international privacy standards including GDPR, CCPA, and PECR.
        </p>
      </section>
    </main>
  );
}
