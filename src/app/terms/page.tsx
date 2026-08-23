export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-10 text-slate-300">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Terms of Service</h1>
        <p className="text-slate-400 text-sm mt-2">
          Effective Date: August 23, 2026 | Last Revised: August 2026
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          By accessing, browsing, or utilizing any component of <strong>DevKit Tools</strong> (accessible via <code>https://devkit-tools-nine.vercel.app</code>), you enter into a legally binding agreement to abide by these Terms of Service, along with all applicable local, national, and international laws and regulations.
        </p>
        <p className="leading-relaxed text-sm sm:text-base">
          If you do not agree with or consent to any portion of these terms, you are expressly prohibited from using or accessing our suite of web utilities, client-side tools, and interactive AI diagnostic endpoints.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">2. Description of Platform Services</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          DevKit Tools provides an open-access web application offering 12 specialized, browser-native developer utilities, including but not limited to Base64 encoders/decoders, JSON formatters, JWT token inspectors, Hash generators, Markdown live editors, CSS layout engines, and Optical Character Recognition (OCR) tools.
        </p>
        <p className="leading-relaxed text-sm sm:text-base">
          All standard data processing, string manipulations, and file parsing occur client-side within the user's browser sandbox environment. We do not store, inspect, or log payload strings or private encryption keys provided by the user during standard utility execution.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">3. User Conduct & Acceptable Use Policy</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          You agree to use DevKit Tools solely for lawful software development, testing, debugging, and educational purposes. You explicitly agree not to:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-300">
          <li>Attempt to reverse-engineer, exploit, or flood serverless API gateway routes powering our interactive DevKit AI chat assistant.</li>
          <li>Utilize automated scripts, scrapers, or bot suites that degrade site performance, bypass rate-limiting systems, or interfere with ad display units.</li>
          <li>Submit data or images containing malicious executables, illegal content, or unauthorized trade secrets through client-side tools or diagnostic components.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">4. Intellectual Property Rights</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          The code structure, visual branding, UI layouts, graphics, and custom component design of DevKit Tools are protected by copyright, trademark, and intellectual property laws. Users retain full ownership and intellectual property rights over any text, code, JSON schemas, or images uploaded or processed through our client-side tools.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">5. AI Assistant & OCR Tool Specifics</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          Our platform integrates interactive AI debugging assistance and client-side OCR error scanning. Automated diagnostic recommendations provided by the DevKit AI assistant are meant solely as development guidance. Users are responsible for testing and validating any code snippets or configuration modifications before deploying them into live production environments.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">6. Disclaimer of Warranties</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          The platform and all included utilities are provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis without warranties of any kind, whether express or implied. DevKit Tools does not warrant that tool executions will be uninterrupted, error-free, or entirely secure from local browser environment anomalies.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">7. Limitation of Liability</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          Under no circumstances shall DevKit Tools, its developers, or infrastructure partners be held liable for direct, indirect, incidental, special, or consequential damages resulting from data loss, system downtime, compiler output discrepancies, or reliance on AI assistant diagnostic recommendations.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">8. Service Modifications & Contact</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          We reserve the right to modify, suspend, or update these Terms of Service at any time. For questions regarding legal compliance, contact us at <code>terms@devkit-tools.com</code>.
        </p>
      </section>
    </main>
  );
}
