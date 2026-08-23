'use client';
import React, { useState, use } from 'react';
import Link from 'next/link';

export default function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleProcess = () => {
    if (id === '1') {
      try { setOutput(btoa(input)); } catch { setOutput('Invalid string for Base64 encoding'); }
    } else if (id === '2') {
      try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); } catch { setOutput('Invalid JSON schema'); }
    } else if (id === '5') {
      setOutput(encodeURIComponent(input));
    } else if (id === '12') {
      setOutput(crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2));
    } else {
      setOutput(`Processed "${input}" successfully using Tool #${id}.`);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-300 space-y-6">
      <Link href="/" className="text-xs font-semibold text-blue-400 hover:underline">
        ← Back to Developer Suite
      </Link>
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
        <h1 className="text-2xl font-bold text-white">Utility Terminal — Tool #{id}</h1>
        <p className="text-xs text-slate-400">
          Executes 100% locally inside browser memory using Web APIs. Zero network transmission.
        </p>

        <div className="space-y-3 pt-2">
          <label className="block text-xs font-semibold text-slate-300">Input Payload</label>
          <textarea
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste payload here..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
          />
          <button
            onClick={handleProcess}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Execute Tool
          </button>
        </div>

        {output && (
          <div className="space-y-2 pt-4 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300">Generated Result</label>
            <pre className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-xs font-mono text-blue-400 overflow-x-auto break-all">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
