export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-10 text-slate-300">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Contact Us</h1>
        <p className="text-slate-400 text-base mt-2">
          Reach out to the DevKit Tools technical support, feedback, and privacy compliance team.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">How to Get Support</h2>
        <p className="leading-relaxed text-sm sm:text-base">
          Whether you have identified a bug in one of our browser tools, wish to suggest a new utility feature, or need to verify our data processing security practices, our development team is ready to assist you.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold text-white">Department Channels</h2>
          <div className="space-y-4 text-sm">
            <div>
              <span className="block text-slate-400 text-xs uppercase tracking-wider font-semibold">Technical Support & Bug Reports</span>
              <span className="font-mono text-blue-400 font-semibold text-base">support@devkit-tools.com</span>
              <p className="text-xs text-slate-400 mt-1">For tool runtime errors, browser incompatibility issues, or compiler bug reports.</p>
            </div>
            <div>
              <span className="block text-slate-400 text-xs uppercase tracking-wider font-semibold">Privacy Policy & Compliance</span>
              <span className="font-mono text-blue-400 font-semibold text-base">privacy@devkit-tools.com</span>
              <p className="text-xs text-slate-400 mt-1">For GDPR/CCPA data transparency inquiries or policy verification.</p>
            </div>
            <div>
              <span className="block text-slate-400 text-xs uppercase tracking-wider font-semibold">Operating Hours & Response SLA</span>
              <p className="text-slate-300 text-xs mt-1">Monday – Friday | Expected response within 24 to 48 business hours.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h2 className="text-xl font-bold text-white">Submit Direct Inquiry</h2>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
              <input type="text" placeholder="e.g. Alex Morgan" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
              <input type="email" placeholder="alex@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Inquiry Category</label>
              <select className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
                <option>Bug Report / Utility Error</option>
                <option>Feature Request</option>
                <option>Privacy / Legal Inquiry</option>
                <option>General Feedback</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Message Details</label>
              <textarea rows={4} placeholder="Describe your question or technical issue in detail..." className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
