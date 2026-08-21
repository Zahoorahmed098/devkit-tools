export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="text-xs text-slate-400">Last updated: August 2026</p>

      <section className="space-y-3 text-sm text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">1. Client-Side Processing</h2>
        <p>
          DevKit Tools operates entirely on client-side browser execution. When you format JSON, inspect JWT tokens, or convert text, your input data is processed locally within your web browser. We do not transmit, store, or log your input data on any remote server.
        </p>

        <h2 className="text-xl font-semibold text-white">2. Cookies and Analytics</h2>
        <p>
          We use third-party analytics and advertising services (such as Google AdSense) that may use cookies to serve ads based on your visit to this site and other sites on the Internet. You may opt out of personalized advertising by visiting Google's Ad Settings.
        </p>

        <h2 className="text-xl font-semibold text-white">3. Third-Party Links</h2>
        <p>
          Our platform may contain links to external sites. We are not responsible for the content or privacy practices of external websites.
        </p>
      </section>
    </div>
  );
}
