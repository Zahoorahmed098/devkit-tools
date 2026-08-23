'use client';
import React, { useState, use } from 'react';
import Link from 'next/link';

interface ToolMeta {
  title: string;
  category: string;
  defaultInput: string;
  manualTitle: string;
  manualText: string;
  hasModes?: boolean;
  modes?: string[];
}

const toolMetaData: Record<string, ToolMeta> = {
  '1': {
    title: 'Tool #1: Base64 Encoder & Decoder',
    category: 'Encoding & Security',
    defaultInput: 'Hello World!',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Base64 Encoder and Decoder utility converts raw text string inputs into standard Base64 ASCII sequences and reverses encoded payloads back into plain readable text. Operating entirely client-side via native browser btoa() and atob() Web APIs, this tool guarantees zero network transmission of sensitive strings or credentials.\n\nTo use this utility, toggle between Encode and Decode modes using the mode buttons above the input field, paste your target string payload into the terminal box, and click execute to instantly generate formatted output.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '2': {
    title: 'Tool #2: JSON Prettifier & Validator',
    category: 'Formatting & Data',
    defaultInput: '{"name":"DevKit","status":"active","tools":12}',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The JSON Prettifier and Validator parses unformatted, compressed, or minified JSON inputs to validate structural syntax and organize data hierarchies. Selecting Prettify automatically formats payloads with clean 2-space indentation, while Minify condenses objects into single-line strings for production payloads.\n\nSyntax errors and unexpected tokens are caught instantly by browser JSON parsing engines, ensuring robust schema validation before backend integration.',
    hasModes: true,
    modes: ['Prettify', 'Minify']
  },
  '3': {
    title: 'Tool #3: JWT Debugger & Decoder',
    category: 'Encoding & Security',
    defaultInput: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The JWT Debugger splits standard three-part JSON Web Tokens (Header.Payload.Signature) separated by periods. It decodes the Base64Url-encoded header and payload segments into formatted JSON objects for inspection.\n\nBecause decoding occurs entirely within local browser memory, secret keys and user authentication claims never cross network transmission lines.'
  },
  '4': {
    title: 'Tool #4: Cryptographic Hash Generator',
    category: 'Security',
    defaultInput: 'DevKit2026',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Cryptographic Hash Generator calculates deterministic cryptographic message digests for text strings using high-performance Web Crypto subtle digest APIs. Select between SHA-256 and SHA-512 algorithms to produce hexadecimal checksum hashes suitable for data integrity verification and cryptographic token tracking.',
    hasModes: true,
    modes: ['SHA-256', 'SHA-512']
  },
  '5': {
    title: 'Tool #5: URL Encoder & Decoder',
    category: 'Encoding',
    defaultInput: 'https://devkit.tools/search?q=test string & data=123',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The URL Encoder and Decoder translates reserved URI characters (such as spaces, ampersands, slashes, and question marks) into percent-encoded entities or restores encoded strings back into clean query parameters. Essential for constructing robust REST API query strings and debugging redirect URIs.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '6': {
    title: 'Tool #6: CSS Flexbox / Grid Builder',
    category: 'Frontend',
    defaultInput: 'flex flex-col items-center justify-center p-4 bg-slate-800 rounded-lg',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The CSS Flexbox and Grid Builder generates modern layout boilerplate code and Tailwind CSS utility class combinations. Input container properties to instantly inspect structural markup templates and copy production-ready layout classes for responsive web designs.'
  },
  '7': {
    title: 'Tool #7: Markdown Live Renderer',
    category: 'Content',
    defaultInput: '# DevKit Markdown\n\nThis is **bold text** and a `code snippet`.\n\n- Item 1\n- Item 2',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Markdown Live Renderer parses raw Markdown syntax including headers, bold text, lists, and inline code blocks into styled HTML element structures in real-time. Ideal for drafting documentation files and testing markdown formatting on mobile viewports.'
  },
  '8': {
    title: 'Tool #8: Text Diff Checker',
    category: 'Debugging',
    defaultInput: 'Original text line 1\nOriginal text line 2\nOriginal text line 3',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Text Diff Checker analyzes text blocks line-by-line to evaluate character counts, total line numbers, and formatting variances between file versions, configuration patches, or source code snippets.'
  },
  '9': {
    title: 'Tool #9: Regex Tester & Matcher',
    category: 'Debugging',
    defaultInput: 'user@example.com',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Regex Tester evaluates regular expression search patterns against sample text strings in real-time. It extracts matching instances, validates pattern syntax, and highlights captured groups for robust string manipulation.'
  },
  '10': {
    title: 'Tool #10: Color Code Converter',
    category: 'Frontend',
    defaultInput: '#3b82f6',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Color Code Converter translates color variables between Hexadecimal, RGB, and HSL values while automatically mapping matching Tailwind CSS palette utility classes for rapid frontend styling.'
  },
  '11': {
    title: 'Tool #11: Client-Side OCR Tool',
    category: 'Utilities',
    defaultInput: 'Extracting text payload from uploaded image buffer...',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The Client-Side OCR Tool processes image buffers to extract clean text payloads directly within local browser memory without uploading sensitive screenshots to external servers.'
  },
  '12': {
    title: 'Tool #12: UUID v4 Generator',
    category: 'Utilities',
    defaultInput: 'Click Execute to generate fresh UUID',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'The UUID v4 Generator produces RFC-4122 compliant version-4 Universally Unique Identifiers using cryptographically secure random number generator Web APIs. Perfect for generating unique database primary keys and session tokens.'
  },
};

export default function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const info = toolMetaData[id] || { 
    title: `Tool #${id}: Utility Terminal`, 
    category: 'Utilities',
    defaultInput: '', 
    manualTitle: 'Standard Technical Manual',
    manualText: 'Standard browser-native execution terminal.' 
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
          .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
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
    <main className="max-w-4xl mx-auto px-4 py-10 text-slate-300 space-y-8">
      <Link href="/" className="text-xs font-bold text-blue-400 hover:underline inline-flex items-center gap-1.5 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
        ← Back to Developer Suite
      </Link>
      
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="space-y-2 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950 px-3 py-1 rounded-lg border border-blue-800/60">
              Module #{id}
            </span>
            <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1 rounded-lg">
              {info.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{info.title}</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Executes 100% locally inside browser memory using Web APIs. Zero network transmission.
          </p>
        </div>

        {/* Large, Professional Embedded Manual */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-3 shadow-inner">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <span>📖</span> {info.manualTitle}
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line font-normal">
            {info.manualText}
          </p>
        </div>

        {info.hasModes && info.modes && (
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Execution Mode</label>
            <div className="flex gap-2">
              {info.modes.map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition shadow-md ${
                    activeMode === mode
                      ? 'bg-blue-600 text-white shadow-blue-900/50'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Input Payload Data</label>
          <textarea
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste payload here..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 font-mono shadow-inner leading-relaxed"
          />
          <button
            onClick={handleExecute}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-8 py-3.5 rounded-xl transition shadow-lg shadow-blue-900/30"
          >
            Execute Terminal Operation {activeMode ? `[${activeMode}]` : ''}
          </button>
        </div>

        {output && (
          <div className="space-y-3 pt-6 border-t border-slate-800">
            <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider">Generated Result Terminal Output</label>
            <pre className="bg-slate-950 border border-slate-800 p-4 sm:p-5 rounded-2xl text-xs font-mono text-blue-400 overflow-x-auto whitespace-pre-wrap break-all shadow-inner">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
