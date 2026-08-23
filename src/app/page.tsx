'use client';
import React, { useState } from 'react';

const toolsList = [
  { id: '1', name: 'Base64 Encoder / Decoder', cat: 'Encoding & Security', desc: 'Convert text or binary data into standard Base64 format and decode encoded strings in real-time.' },
  { id: '2', name: 'JSON Prettifier & Validator', cat: 'Formatting & Data', desc: 'Format, validate, and minify complex JSON schemas with error highlighting.' },
  { id: '3', name: 'JWT Debugger & Decoder', cat: 'Encoding & Security', desc: 'Decode JSON Web Tokens locally to inspect header, payload, and signature contents.' },
  { id: '4', name: 'Cryptographic Hash Generator', cat: 'Security', desc: 'Generate secure SHA-256, SHA-512, and MD5 hashes directly in browser memory.' },
  { id: '5', name: 'URL Encoder / Decoder', cat: 'Encoding', desc: 'Safely encode special characters for URI query parameters and decode URL strings.' },
  { id: '6', name: 'CSS Flexbox / Grid Builder', cat: 'Frontend', desc: 'Interactive visual builder for generating responsive CSS layout code.' },
  { id: '7', name: 'Markdown Live Renderer', cat: 'Content', desc: 'Write raw Markdown and preview rendered HTML output side-by-side.' },
  { id: '8', name: 'Text Diff Checker', cat: 'Debugging', desc: 'Compare two blocks of text or code to highlight insertions, deletions, and line changes.' },
  { id: '9', name: 'Regex Tester & Matcher', cat: 'Debugging', desc: 'Build and validate regular expression patterns against test strings with regex breakdown.' },
  { id: '10', name: 'Color Code Converter', cat: 'Frontend', desc: 'Convert color variables between HEX, RGB, HSL, and Tailwind color scales.' },
  { id: '11', name: 'Client-Side OCR Tool', cat: 'Utilities', desc: 'Extract plain text from uploaded images using local WebAssembly optical character recognition.' },
  { id: '12', name: 'UUID v4 Generator', cat: 'Utilities', desc: 'Generate cryptographically secure random Universally Unique Identifiers (UUIDs).' },
];

export default function HomePage() {
  const [uuid, setUuid] = useState('Click button to generate UUID');

  const generateUUID = () => {
    const newUuid = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    setUuid(newUuid);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <section className="text-center space-y-3 pt-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          DevKit <span className="text-blue-500">Tools</span> Platform
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          High-performance, client-side developer utilities featuring zero-server data transfer, integrated AI diagnostic assistance, and comprehensive step-by-step documentation for modern software engineering workflows.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-lg font-bold text-white border-l-4 border-blue-500 pl-3">
          Interactive Developer Utilities Suite
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {toolsList.map((tool) => (
            <div key={tool.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-blue-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-800/40">
                  {tool.cat}
                </span>
                <span className="text-xs font-mono text-slate-500">#{tool.id}</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-1">{tool.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tool.desc}</p>
              </div>

              {/* Tool #12 Interactive Execution Fix */}
              {tool.id === '12' ? (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
                  <div className="font-mono text-xs text-blue-400 break-all bg-slate-900 p-2 rounded border border-slate-800 select-all">
                    {uuid}
                  </div>
                  <button
                    onClick={generateUUID}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs py-2 rounded-lg transition"
                  >
                    Generate UUID v4
                  </button>
                </div>
              ) : (
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs py-2 rounded-lg transition">
                  Open Tool →
                </button>
              )}

              {/* Restored Instruction Manual & Usage Guide */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 space-y-1.5 text-xs">
                <div className="font-bold text-slate-200 flex items-center gap-1.5 text-[11px]">
                  📖 Instruction Manual & Usage Guide
                </div>
                <p className="text-slate-400 text-[11px]">
                  <strong className="text-slate-300">Overview:</strong> Utility processes inputs natively inside browser memory.
                </p>
                <p className="text-slate-400 text-[11px]">
                  <strong className="text-slate-300">How to Use:</strong> Provide input payloads into the interactive interface to generate instant output strings.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Why Use DevKit Tools for Software Development?</h2>
        <div className="space-y-3 text-xs text-slate-300">
          <p>
            <strong className="text-white">🔒 100% Client-Side Privacy:</strong> Executes entirely via browser Web APIs. Your data never leaves your local device.
          </p>
          <p>
            <strong className="text-white">⚡ Instant Execution Speeds:</strong> Eliminating network requests ensures instant output generation and offline availability.
          </p>
        </div>
      </section>
    </main>
  );
}
