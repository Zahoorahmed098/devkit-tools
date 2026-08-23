export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 space-y-8 text-slate-300">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-extrabold text-white">About DevKit Tools</h1>
        <p className="text-slate-400 text-sm mt-1">
          A client-side developer utility platform designed for web development, formatting, encoding, and debugging.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">1. Client-Side Engineering</h2>
        <p className="text-sm leading-relaxed">
          DevKit Tools provides instant, browser-native developer utilities. All operations run strictly within your local browser context using standard Web APIs and JavaScript engines without sending data to external servers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">2. Developer Utility Ecosystem</h2>
        <p className="text-sm leading-relaxed">
          Our platform includes 12 individual utilities covering Base64 encoding/decoding, JSON schema validation, JWT inspection, cryptographic hashing (SHA-256/MD5), CSS layout building, Markdown live rendering, string diff checking, and optical character recognition (OCR).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">3. Privacy & Performance Standards</h2>
        <p className="text-sm leading-relaxed">
          By eliminating server-side payloads, DevKit Tools guarantees maximum speed and zero data retention, ensuring complete compliance with global data privacy standards.
        </p>
      </section>
    </main>
  );
}
