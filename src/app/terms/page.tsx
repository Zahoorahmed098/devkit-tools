export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-slate-300">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Terms of Service</h1>
        <p className="text-slate-400 text-sm mt-2">Last Updated: August 2026</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">1. Agreement to Terms</h2>
        <p className="leading-relaxed">
          By accessing or using <strong>DevKit Tools</strong>, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using or accessing our tools and web platform.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">2. Intellectual Property & Usage License</h2>
        <p className="leading-relaxed">
          Permission is granted to freely utilize all 12 client-side developer tools provided on DevKit Tools for personal, educational, software development, commercial, and operational workflows.
        </p>
        <p className="leading-relaxed">You agree not to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Attempt to reverse engineer, decompile, or overload serverless AI gateway route endpoints.</li>
          <li>Use automated scraping scripts or bots that interfere with platform availability or advertising delivery.</li>
          <li>Use the tools for malicious cyber activities, including transmitting unauthorized executable malware or brute-forcing cryptographic strings.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">3. Disclaimer of Warranties</h2>
        <p className="leading-relaxed">
          The utilities and interactive AI assistant on DevKit Tools are provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis. DevKit Tools makes no warranties, expressed or implied, regarding output accuracy, compiler runtime execution perfection, or absolute cryptographic key uniqueness.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">4. Limitation of Liability</h2>
        <p className="leading-relaxed">
          In no event shall DevKit Tools, its developers, or its hosting infrastructure providers be liable for any direct, indirect, incidental, or consequential damages arising out of the use or inability to use the site utilities or diagnostic output.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">5. Governing Law & Modifications</h2>
        <p className="leading-relaxed">
          We reserve the right to revise or update these Terms of Service at any time without prior notice. Continued usage of DevKit Tools constitutes acceptance of the latest published terms.
        </p>
      </section>
    </main>
  );
}
