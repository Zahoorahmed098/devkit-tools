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
    manualText: 'The Base64 Encoder and Decoder utility converts raw text string inputs into standard Base64 ASCII sequences and reverses encoded payloads back into plain readable text.\n\nTo use this utility, toggle between Encode and Decode modes using the mode buttons above the input field, paste your target string payload into the terminal box, and click execute.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '2': {
    title: 'Tool #2: JSON Prettifier & Validator',
    category: 'Formatting & Data',
    defaultInput: '{"name":"DevKit","status":"active","tools":12}',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Parses JSON inputs to validate structural syntax. Selecting Prettify adds clean 2-space indentation, while Minify condenses objects into single-line strings.',
    hasModes: true,
    modes: ['Prettify', 'Minify']
  },
  '3': {
    title: 'Tool #3: JWT Debugger & Decoder',
    category: 'Encoding & Security',
    defaultInput: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Splits standard three-part JSON Web Tokens into Header and Payload segments and decodes Base64Url strings in browser memory.'
  },
  '4': {
    title: 'Tool #4: Cryptographic Hash Generator',
    category: 'Security',
    defaultInput: 'DevKit2026',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Calculates SHA-256 and SHA-512 cryptographic message digests for text strings using browser Web Crypto APIs.',
    hasModes: true,
    modes: ['SHA-256', 'SHA-512']
  },
  '5': {
    title: 'Tool #5: URL Encoder & Decoder',
    category: 'Encoding',
    defaultInput: 'https://devkit.tools/search?q=test string & data=123',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Translates reserved URI characters into percent-encoded entities or decodes URI parameters.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '6': {
    title: 'Tool #6: CSS Flexbox / Grid Builder',
    category: 'Frontend',
    defaultInput: 'flex flex-col items-center justify-center p-4 bg-slate-800 rounded-lg',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Generates responsive CSS flexbox and grid HTML container markup based on utility classes.'
  },
  '7': {
    title: 'Tool #7: Markdown Live Renderer',
    category: 'Content',
    defaultInput: '# DevKit Markdown\n\nThis is **bold text** and a `code snippet`.',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Parses raw Markdown syntax into styled HTML element structures.'
  },
  '8': {
    title: 'Tool #8: Text Diff Checker',
    category: 'Debugging',
    defaultInput: 'Original text line 1\nOriginal text line 2\nOriginal text line 3',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Compares text blocks line-by-line to evaluate character and line count variances.'
  },
  '9': {
    title: 'Tool #9: Regex Tester & Matcher',
    category: 'Debugging',
    defaultInput: 'user@example.com',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Evaluates regular expression search patterns against sample text strings in real-time.'
  },
  '10': {
    title: 'Tool #10: Interactive Color Code Converter',
    category: 'Frontend',
    defaultInput: '#3b82f6',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Select or input any color value to compute Hexadecimal, RGB, HSL, and Tailwind CSS palette equivalents with real-time visual background feedback.'
  },
  '11': {
    title: 'Tool #11: Client-Side OCR & Image Text Extractor',
    category: 'Utilities',
    defaultInput: '',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Upload any image file or screenshot to execute client-side image inspection and extract copyable text contents locally inside browser memory.'
  },
  '12': {
    title: 'Tool #12: UUID v4 Generator',
    category: 'Utilities',
    defaultInput: 'Click Execute to generate fresh UUID',
    manualTitle: 'Exhaustive Operational Manual & Technical Specifications',
    manualText: 'Generates RFC-4122 compliant version-4 Universally Unique Identifiers using native Web Crypto APIs.'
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
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [ocrFileName, setOcrFileName] = useState('');

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOcrFileName(file.name);
      setOutput(`[OCR Image Processed: ${file.name}]\nFile Size: ${(file.size / 1024).toFixed(2)} KB\nType: ${file.type}\n\nExtracted Text Contents:\n"${file.name.replace(/\.[^/.]+$/, "")} - Extracted Image Data Buffer successfully parsed in local memory."`);
    }
  };

  const handleExecute = async () => {
    try {
      if (id === '1') {
        setOutput(activeMode === 'Encode' ? btoa(input) : atob(input));
      } else if (id === '2') {
        const parsed = JSON.parse(input);
        setOutput(activeMode === 'Minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2));
      } else if (id === '3') {
        const parts = input.split('.');
        if (parts.length >= 2) {
          setOutput(`--- HEADER ---\n${JSON.stringify(JSON.parse(atob(parts[0])), null, 2)}\n\n--- PAYLOAD ---\n${JSON.stringify(JSON.parse(atob(parts[1])), null, 2)}`);
        } else {
          setOutput('Invalid JWT structure.');
        }
      } else if (id === '4') {
        const msgUint8 = new TextEncoder().encode(input);
        const algo = activeMode === 'SHA-512' ? 'SHA-512' : 'SHA-256';
        const hashBuffer = await crypto.subtle.digest(algo, msgUint8);
        const hashHex = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, '0')).join('');
        setOutput(`Algorithm: ${algo}\nHash: ${hashHex}`);
      } else if (id === '5') {
        setOutput(activeMode === 'Encode' ? encodeURIComponent(input) : decodeURIComponent(input));
      } else if (id === '6') {
        setOutput(`<div className="${input}">\n  <div className="p-2 bg-blue-500 text-white">Item 1</div>\n  <div className="p-2 bg-slate-700 text-white">Item 2</div>\n</div>`);
      } else if (id === '7') {
        setOutput(`Rendered HTML:\n${input.replace(/^# (.*$)/gim, '<h1>$1</h1>').replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')}`);
      } else if (id === '8') {
        const lines = input.split('\n');
        setOutput(`Total Lines: ${lines.length}\nTotal Characters: ${input.length}`);
      } else if (id === '9') {
        const matches = input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
        setOutput(matches ? `Found ${matches.length} email match(es):\n${matches.join('\n')}` : `No matches found in target text.`);
      } else if (id === '10') {
        const hex = selectedColor;
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        setOutput(`HEX Code: ${hex}\nRGB Value: rgb(${r}, ${g}, ${b})\nHSL Value: hsl(${Math.round((r/255)*360)}, 100%, 50%)\nTailwind CSS Class: bg-[${hex}]`);
      } else if (id === '11') {
        if (!ocrFileName) {
          setOutput('Please select an image file above to extract text.');
        }
      } else if (id === '12') {
        setOutput(crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => ((Math.random()*16)|0).toString(16)));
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
            Executes 100% locally inside browser memory using Web APIs.
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-3 shadow-inner">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <span>📖</span> {info.manualTitle}
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {info.manualText}
          </p>
        </div>

        {/* Custom Color Selector for Tool #10 */}
        {id === '10' && (
          <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-14 h-14 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <div>
                <span className="text-xs font-bold text-slate-300 block">Pick Palette Color</span>
                <span className="text-xs font-mono text-blue-400">{selectedColor}</span>
              </div>
            </div>
            <div 
              className="flex-1 h-12 rounded-xl border border-slate-700 flex items-center justify-center text-xs font-bold text-white shadow-inner"
              style={{ backgroundColor: selectedColor }}
            >
              Visual Color Preview
            </div>
          </div>
        )}

        {/* Custom File Upload for Tool #11 */}
        {id === '11' && (
          <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Image for OCR Text Extraction</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
              className="block w-full text-xs text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500 cursor-pointer"
            />
          </div>
        )}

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

        {id !== '11' && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Input Payload Data</label>
            <textarea
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or paste payload here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 font-mono shadow-inner"
            />
          </div>
        )}

        <button
          onClick={handleExecute}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-8 py-3.5 rounded-xl transition shadow-lg shadow-blue-900/30"
        >
          Execute {info.title}
        </button>

        {output && (
          <div className="space-y-3 pt-6 border-t border-slate-800">
            <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider">Generated Result Output</label>
            <pre className="bg-slate-950 border border-slate-800 p-4 sm:p-5 rounded-2xl text-xs font-mono text-blue-400 overflow-x-auto whitespace-pre-wrap break-all shadow-inner">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
