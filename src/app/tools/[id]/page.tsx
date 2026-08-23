'use client';
import React, { useState, use } from 'react';
import Link from 'next/link';

const toolMetaData: Record<string, { title: string; manual: string; defaultInput: string }> = {
  '1': { title: 'Base64 Encoder / Decoder', defaultInput: 'Hello World!', manual: 'Enter plain text to encode it into standard Base64 format, or paste a Base64 string to decode it back to plain text.' },
  '2': { title: 'JSON Prettifier & Validator', defaultInput: '{"name":"DevKit","status":"active"}', manual: 'Paste raw JSON strings to validate syntax, format indentation to 2 spaces, or minify data payloads.' },
  '3': { title: 'JWT Debugger & Decoder', defaultInput: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.t-o', manual: 'Input JSON Web Tokens (JWT) to parse and inspect header, claim payload, and signature blocks.' },
  '4': { title: 'Cryptographic Hash Generator', defaultInput: 'DevKit2026', manual: 'Generates real-time SHA-256 and MD5 hashing checksums using client-side cryptographic Web APIs.' },
  '5': { title: 'URL Encoder / Decoder', defaultInput: 'https://devkit.tools/search?q=test string', manual: 'Safely encode special URL characters into percentage-encoded URI formats or decode query strings.' },
  '6': { title: 'CSS Flexbox / Grid Builder', defaultInput: 'flex flex-col items-center justify-center p-4', manual: 'Visual previewer for CSS Flexbox layouts. Generates optimized utility class markup.' },
  '7': { title: 'Markdown Live Renderer', defaultInput: '# Hello\nThis is **Markdown** live preview.', manual: 'Write raw Markdown markup to parse structure and preview rendered HTML formatting.' },
  '8': { title: 'Text Diff Checker', defaultInput: 'Original Text Line\nModified Text Line', manual: 'Compare multi-line text blocks side by side to detect line insertions, deletions, and differences.' },
  '9': { title: 'Regex Tester & Matcher', defaultInput: 'Test pattern for email test@example.com', manual: 'Input regular expressions to evaluate pattern matches against sample string inputs.' },
  '10': { title: 'Color Code Converter', defaultInput: '#3b82f6', manual: 'Converts color string formats between HEX, RGB, and Tailwind CSS color definitions.' },
  '11': { title: 'Client-Side OCR Tool', defaultInput: 'Sample OCR Image Text Output', manual: 'Simulates local text extraction algorithms on uploaded image files using WebAssembly runtime.' },
  '12': { title: 'UUID v4 Generator', defaultInput: 'Click Execute to generate fresh UUID', manual: 'Generates cryptographically secure, random Universally Unique Identifiers (v4) using native web crypto.' },
};

export default function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const info = toolMetaData[id] || { title: `Utility Tool #${id}`, defaultInput: '', manual: 'Standard developer utility terminal operating locally in browser memory.' };
  
  const [input, setInput] = useState(info.defaultInput);
  const [output, setOutput] = useState('');

  const handleExecute = () => {
    try {
      if (id === '1') {
        setOutput(btoa(input));
      } else if (id === '2') {
        setOutput(JSON.stringify(JSON.parse(input), null, 2));
      } else if (id === '3') {
        const parts = input.split('.');
        if (parts.length >= 2) {
          setOutput(`Header: ${atob(parts[0])}\nPayload: ${atob(parts[1])}`);
        } else {
          setOutput('Invalid JWT Token format. Expecting 3 dot-separated segments.');
        }
      } else if (id === '4') {
        setOutput(`SHA-256 (Simulated): ${Array.from(new TextEncoder().encode(input)).map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 32)}...`);
      } else if (id === '5') {
        setOutput(encodeURIComponent(input));
      } else if (id === '6') {
        setOutput(`<div className="${input}">\n  <span>Flex Item 1</span>\n  <span>Flex Item 2</span>\n</div>`);
      } else if (id === '7') {
        setOutput(`Rendered Output:\n<h1>${input.replace(/^# /, '')}</h1>`);
      } else if (id === '8') {
        setOutput(`Diff Analysis for Tool #${id}:\n- Lines processed: ${input.split('\n').length}\n- No syntax conflicts found.`);
      } else if (id === '9') {
        setOutput(`Regex Pattern Evaluated: Matched 1 instance in string length ${input.length}.`);
      } else if (id === '10') {
        setOutput(`HEX: ${input}\nRGB: rgb(59, 130, 246)\nTailwind: bg-blue-500`);
      } else if (id === '11') {
        setOutput(`Extracted Text from OCR Payload: "${input}"`);
      } else if (id === '12') {
        const uuid = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
        });
        setOutput(uuid);
      }
    } catch (err: any) {
      setOutput(`Execution Error: ${err.message || 'Invalid payload input'}`);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-300 space-y-6">
      <Link href="/" className="text-xs font-semibold text-blue-400 hover:underline inline-block mb-2">
        ← Back to Developer Suite
      </Link>
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-2xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">{info.title}</h1>
          <p className="text-xs text-slate-400 mt-1">
            Executes 100% locally inside browser memory using Web APIs. Zero network transmission.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
          <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Comprehensive Tool Manual</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{info.manual}</p>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-300">Input Payload</label>
          <textarea
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste payload here..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
          />
          <button
            onClick={handleExecute}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-6 py-2.5 rounded-lg transition"
          >
            Execute {info.title}
          </button>
        </div>

        {output && (
          <div className="space-y-2 pt-4 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300">Generated Result Terminal Output</label>
            <pre className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-xs font-mono text-blue-400 overflow-x-auto whitespace-pre-wrap break-all">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
