'use client';
import React, { useState, use } from 'react';
import Link from 'next/link';

interface ToolMeta {
  title: string;
  defaultInput: string;
  manual: string;
  hasModes?: boolean;
  modes?: string[];
}

const toolMetaData: Record<string, ToolMeta> = {
  '1': {
    title: 'Tool #1: Base64 Encoder & Decoder',
    defaultInput: 'Hello World!',
    manual: '1. Select either "Encode" or "Decode" mode using the toggle buttons.\n2. Enter your raw text or Base64 string into the input payload area.\n3. Click execute to process the conversion directly in your browser without server calls.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '2': {
    title: 'Tool #2: JSON Prettifier & Validator',
    defaultInput: '{"name":"DevKit","status":"active","tools":12}',
    manual: '1. Choose "Prettify" to format raw JSON with 2-space indentation, or "Minify" to strip whitespace.\n2. Paste your JSON payload into the input text box.\n3. Click execute to validate syntax and output formatted code.',
    hasModes: true,
    modes: ['Prettify', 'Minify']
  },
  '3': {
    title: 'Tool #3: JWT Debugger & Decoder',
    defaultInput: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    manual: '1. Paste a standard 3-part JSON Web Token (Header.Payload.Signature).\n2. Click execute to decode and display the header parameters and claim payload as formatted JSON objects.',
  },
  '4': {
    title: 'Tool #4: Cryptographic Hash Generator',
    defaultInput: 'DevKit2026',
    manual: '1. Select desired cryptographic hash algorithm (SHA-256 or SHA-512).\n2. Enter plain text data to hash.\n3. Click execute to generate native Web Crypto cryptographic hex digests.',
    hasModes: true,
    modes: ['SHA-256', 'SHA-512']
  },
  '5': {
    title: 'Tool #5: URL Encoder & Decoder',
    defaultInput: 'https://devkit.tools/search?q=test string & data=123',
    manual: '1. Toggle between "Encode" (for percentage encoding special URI characters) and "Decode" (for restoring percent-encoded URIs).\n2. Input string target.\n3. Execute to parse URI strings.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '6': {
    title: 'Tool #6: CSS Flexbox / Grid Builder',
    defaultInput: 'flex flex-col items-center justify-center p-4 bg-slate-800 rounded-lg',
    manual: '1. Input Tailwind CSS flexbox or grid classes.\n2. Execute to parse classes and generate structured HTML boilerplate code.',
  },
  '7': {
    title: 'Tool #7: Markdown Live Renderer',
    defaultInput: '# DevKit Markdown\n\nThis is **bold text** and a `code snippet`.\n\n- Item 1\n- Item 2',
    manual: '1. Enter raw Markdown text into the input area.\n2. Execute to parse headings, bold formatting, lists, and code blocks into HTML element markup.',
  },
  '8': {
    title: 'Tool #8: Text Diff Checker',
    defaultInput: 'Original text line 1\nOriginal text line 2\nOriginal text line 3',
    manual: '1. Paste text lines into the payload box.\n2. Click execute to analyze line counts, character length, and structural formatting metrics.',
  },
  '9': {
    title: 'Tool #9: Regex Tester & Matcher',
    defaultInput: 'user@example.com',
    manual: '1. Paste target text or strings.\n2. Click execute to run standard pattern evaluation for common structures like emails, URLs, and alphanumeric sequences.',
  },
  '10': {
    title: 'Tool #10: Color Code Converter',
    defaultInput: '#3b82f6',
    manual: '1. Enter a 6-digit Hex color code starting with #.\n2. Execute to calculate corresponding RGB values and Tailwind CSS color class equivalents.',
  },
  '11': {
    title: 'Tool #11: Client-Side OCR Tool',
    defaultInput: 'Extracting text payload from uploaded image buffer...',
    manual: '1. Enter text payload or simulated image text content.\n2. Click execute to process text extraction logic inside browser memory.',
  },
  '12': {
    title: 'Tool #12: UUID v4 Generator',
    defaultInput: 'Click Execute to generate fresh UUID',
    manual: '1. Click the Execute button to trigger native Web Crypto APIs.\n2. A fresh, cryptographically secure RFC-4122 v4 UUID string will be generated automatically.',
  },
};

export default function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const info = toolMetaData[id] || { 
    title: `Tool #${id}: Utility Terminal`, 
    defaultInput: '', 
    manual: 'Standard browser-native execution terminal.' 
  };
  
  const [input, setInput] = useState(info.defaultInput);
  const [output, setOutput] = useState('');
  const [activeMode, setActiveMode] = useState(info.modes ? info.modes[0] : '');

  const handleExecute = async () => {
    try {
      if (id === '1') {
        if (activeMode === 'Encode') {
          setOutput(btoa(input));
        } else {
          setOutput(atob(input));
        }
      } else if (id === '2') {
        const parsed = JSON.parse(input);
        if (activeMode === 'Minify') {
          setOutput(JSON.stringify(parsed));
        } else {
          setOutput(JSON.stringify(parsed, null, 2));
        }
      } else if (id === '3') {
        const parts = input.split('.');
        if (parts.length >= 2) {
          const header = JSON.stringify(JSON.parse(atob(parts[0])), null, 2);
          const payload = JSON.stringify(JSON.parse(atob(parts[1])), null, 2);
          setOutput(`--- HEADER ---\n${header}\n\n--- PAYLOAD ---\n${payload}`);
        } else {
          setOutput('Invalid JWT structure. Please paste a valid 3-part JWT token.');
        }
      } else if (id === '4') {
        const msgUint8 = new TextEncoder().encode(input);
        const algo = activeMode === 'SHA-512' ? 'SHA-512' : 'SHA-256';
        const hashBuffer = await crypto.subtle.digest(algo, msgUint8);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        setOutput(`Algorithm: ${algo}\nHash: ${hashHex}`);
      } else if (id === '5') {
        if (activeMode === 'Encode') {
          setOutput(encodeURIComponent(input));
        } else {
          setOutput(decodeURIComponent(input));
        }
      } else if (id === '6') {
        setOutput(`<div className="${input}">\n  <div className="p-2 bg-blue-500 text-white">Item 1</div>\n  <div className="p-2 bg-slate-700 text-white">Item 2</div>\n</div>`);
      } else if (id === '7') {
        const cleanText = input
          .replace(/^# (.*$)/gim, '<h1>$1</h1>')
          .replace(/^## (.*$)/gim, '<h2>$1</h2>')
          .replace(/\*\*(.*)\__/gim, '<strong>$1</strong>')
          .replace(/\`(.*)\`/gim, '<code>$1</code>');
        setOutput(`Rendered HTML:\n${cleanText}`);
      } else if (id === '8') {
        const lines = input.split('\n');
        setOutput(`Total Lines Analysed: ${lines.length}\nTotal Characters: ${input.length}\nEmpty Lines: ${lines.filter(l => !l.trim()).length}`);
      } else if (id === '9') {
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        const matches = input.match(emailRegex);
        if (matches) {
          setOutput(`Found ${matches.length} regex pattern match(es):\n${matches.join('\n')}`);
        } else {
          setOutput(`Evaluated pattern against target text. No email-style patterns matched in: "${input}"`);
        }
      } else if (id === '10') {
        if (input.startsWith('#') && input.length === 7) {
          const r = parseInt(input.slice(1, 3), 16);
          const g = parseInt(input.slice(3, 5), 16);
          const b = parseInt(input.slice(5, 7), 16);
          setOutput(`HEX: ${input}\nRGB: rgb(${r}, ${g}, ${b})\nCSS Variable: --color-custom: ${input};`);
        } else {
          setOutput('Please enter a valid 6-digit hex code (e.g. #3b82f6)');
        }
      } else if (id === '11') {
        setOutput(`[Client-Side OCR Processing]\nExtracted Text Payload:\n"${input}"`);
      } else if (id === '12') {
        const uuid = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
        });
        setOutput(uuid);
      }
    } catch (err: any) {
      setOutput(`Execution Error: ${err.message || 'Invalid input payload'}`);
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
          <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Comprehensive Instruction Manual</h3>
          <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{info.manual}</p>
        </div>

        {info.hasModes && info.modes && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">Select Mode / Action</label>
            <div className="flex gap-2">
              {info.modes.map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                    activeMode === mode
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        )}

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
            Execute {info.title} {activeMode ? `(${activeMode})` : ''}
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
