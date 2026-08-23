export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-slate-300">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">About DevKit Tools</h1>
        <p className="text-slate-400 text-sm mt-2">Empowering Developers with Instant, Private, and Fast Web Utilities</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Our Mission</h2>
        <p className="leading-relaxed">
          <strong>DevKit Tools</strong> was created to solve a common developer annoyance: needing simple web tools (Base64 decoders, JSON formatters, JWT inspect tools, or color palette generators) without dealing with cluttered sites, invasive tracking, slow server roundtrips, or exposed private data payload logging.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Why Choose DevKit Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold">🔒 100% Client-Side Privacy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your strings, images, JWT keys, and JSON schemas remain entirely inside your browser sandbox. Nothing is transmitted to external database logs.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold">⚡ Zero Server Delays</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Transformations, hash evaluations, and formatting happen instantly in memory powered by standard browser Web APIs.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold">🤖 Integrated AI Assistance</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Equipped with DevKit AI and client-side OCR error scanning to analyze bug screenshots and suggest instant code fixes.
            </p>
          </div>
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-blue-400 font-bold">📚 In-Depth Documentation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every tool comes accompanied by step-by-step usage guides, specifications, and feature summaries for technical clarity.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Our Technology Stack</h2>
        <p className="leading-relaxed">
          Built using Next.js App Router, React, Tailwind CSS, Web APIs, and client-side optical character recognition. Hosted on Vercel's global edge network for instant loading worldwide.
        </p>
      </section>
    </main>
  );
}
