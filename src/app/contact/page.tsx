export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-slate-300">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Contact Us</h1>
        <p className="text-slate-400 text-sm mt-2">Get in touch with the DevKit Tools support team</p>
      </div>

      <p className="leading-relaxed">
        Have questions, feedback, feature requests, or bug reports? We are happy to assist you. Fill out the contact channel information below or reach out directly via email.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h2 className="text-xl font-bold text-white">Direct Email Channels</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="block text-slate-400 text-xs">General Support & Inquiries</span>
              <span className="font-mono text-blue-400 font-semibold">support@devkit-tools.com</span>
            </div>
            <div>
              <span className="block text-slate-400 text-xs">Privacy & Legal Compliance</span>
              <span className="font-mono text-blue-400 font-semibold">privacy@devkit-tools.com</span>
            </div>
            <div>
              <span className="block text-slate-400 text-xs">Response Time</span>
              <span className="text-slate-300">24 – 48 business hours</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h2 className="text-xl font-bold text-white">Submit Inquiry</h2>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Your Name</label>
              <input type="text" placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Your Email</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Message</label>
              <textarea rows={3} placeholder="Write your message here..." className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm py-2 rounded-lg transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
