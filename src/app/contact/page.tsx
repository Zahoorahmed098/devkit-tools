'use client';
import React, { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-10 text-slate-300">
      <h1 className="text-2xl font-bold text-white mb-2">Contact Support</h1>
      <p className="text-xs text-slate-400 mb-6">Have questions or feedback? Send us a message.</p>

      {submitted ? (
        <div className="bg-blue-950/40 border border-blue-500/30 text-blue-400 p-4 rounded-xl text-xs">
          Thank you for reaching out! Your message has been received.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Name</label>
            <input required type="text" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Email</label>
            <input required type="email" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Message</label>
            <textarea required rows={4} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500" />
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-lg text-xs">
            Send Message
          </button>
        </form>
      )}
    </main>
  );
}
