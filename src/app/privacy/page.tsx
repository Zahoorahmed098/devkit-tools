export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-slate-300">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Privacy Policy</h1>
        <p className="text-slate-400 text-sm mt-2">Last Updated: August 2026</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">1. Introduction</h2>
        <p className="leading-relaxed">
          Welcome to <strong>DevKit Tools</strong> ("we", "our", "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, process, and safeguard your information when you visit and interact with our web-based developer utilities at <code>https://devkit-tools-nine.vercel.app</code>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">2. Client-Side Data Processing Guarantee</h2>
        <p className="leading-relaxed">
          Our core web developer utilities—including the <em>Base64 Encoder/Decoder, Hash Generator, JSON Formatter, JWT Decoder, Code Compiler, Diff Checker, Flexbox Builder, Glassmorphism Generator, Markdown Studio, Image-to-Text OCR, and Text Case Converter</em>—operate entirely within your local browser environment.
        </p>
        <p className="leading-relaxed">
          We do <strong>not</strong> collect, upload, store, inspect, or retain any raw text, API keys, cryptographic secrets, code snippets, uploaded images, or documents you process through our client-side tools. All payload processing runs locally using client-side Web APIs and JavaScript engines.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">3. Information We Collect</h2>
        <p className="leading-relaxed">
          While our core tools process data locally, we may collect standard non-personally identifiable server interaction data automatically:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Log and Usage Data:</strong> Anonymized browser type, operating system platform, language preferences, referring URLs, and request timestamps.</li>
          <li><strong>AI Assistant Interactions:</strong> Text queries and error screenshots submitted voluntarily to our interactive DevKit AI Chat Assistant are transmitted securely to process diagnostic responses via serverless API handlers.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">4. Cookies and Advertising (Google AdSense)</h2>
        <p className="leading-relaxed">
          We utilize third-party advertising partners, including <strong>Google AdSense</strong>, to serve advertisements when you visit our site. These advertising partners may use cookies, web beacons, and similar tracking technologies to serve ads based on your prior visits to our website or other websites on the internet.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to our site and/or other sites on the Internet.</li>
          <li>Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">Google Ads Settings</a>.</li>
          <li>Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">aboutads.info</a>.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">5. Third-Party Links & API Integrations</h2>
        <p className="leading-relaxed">
          Our website may contain external links to third-party services, APIs, or open-source documentation. We are not responsible for the privacy practices or content of external websites. We encourage users to read the privacy policies of any linked sites.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">6. Compliance under GDPR & CCPA</h2>
        <p className="leading-relaxed">
          Under the General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA), users possess rights regarding personal data transparency:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>The right to request disclosure of collected data categories.</li>
          <li>The right to request deletion of any collected interaction data.</li>
          <li>The right to non-discrimination for exercising privacy rights.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">7. Contact Information</h2>
        <p className="leading-relaxed">
          If you have any questions regarding this Privacy Policy or data transparency practices, please contact us at <code>privacy@devkit-tools.com</code>.
        </p>
      </section>
    </main>
  );
}
