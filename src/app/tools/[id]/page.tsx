'use client';
import React, { useState, use } from 'react';
import Link from 'next/link';
import { createWorker } from 'tesseract.js';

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
    manualTitle: 'Operational Manual',
    manualText: 'Encodes and decodes Base64 strings.',
    hasModes: true,
    modes: ['Encode', 'Decode']
  },
  '2': {
    title: 'Tool #2: JSON Prettifier & Validator',
    category: 'Formatting & Data',
    defaultInput: '{"name":"DevKit","status":"active"}',
    manualTitle: 'Operational Manual',
    manualText: 'Prettifies or minifies JSON data structures.',
    hasModes: true,
    modes: ['Prettify', 'Minify']
  },
  '10': {
    title: 'Tool #10: Interactive Color Code Converter',
    category: 'Frontend',
    defaultInput: '#3b82f6',
    manualTitle: 'Operational Manual',
    manualText: 'Convert HEX colors into RGB, HSL, and Tailwind CSS values.'
  },
  '11': {
    title: 'Tool #11: Client-Side OCR & Image Text Extractor',
    category: 'Utilities',
    defaultInput: '',
    manualTitle: 'Operational Manual',
    manualText: 'Upload any screenshot or image file to perform local character extraction using Tesseract.js.'
  },
  '12': {
    title: 'Tool #12: UUID v4 Generator',
    category: 'Utilities',
    defaultInput: '',
    manualTitle: 'Operational Manual',
    manualText: 'Generates RFC-4122 v4 UUIDs using browser crypto.'
  }
};

export default function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const info = toolMetaData[id] || { 
    title: `Tool #${id}: Utility Terminal`, 
    category: 'Utilities',
    defaultInput: '', 
    manualTitle: 'Operational Manual',
    manualText: 'Browser native processing tool.' 
  };

  const [input, setInput] = useState(info.defaultInput);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState(info.modes ? info.modes[0] : '');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');

  const handleImageOCR = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setOutput('Scanning image and extracting text via local OCR engine...');

    try {
      const worker = await createWorker('eng');
      const ret = await worker.recognize(file);
      setOutput(ret.data.text || 'No legible text found in the image.');
      await worker.terminate();
    } catch (err: any) {
      setOutput(`OCR Extraction Failed: ${err.message || 'Unable to process image.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleExecute = async () => {
    try {
      if (id === '1') {
        setOutput(activeMode === 'Encode' ? btoa(input) : atob(input));
      } else if (id === '2') {
        const parsed = JSON.parse(input);
        setOutput(activeMode === 'Minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2));
      } else if (id === '10') {
        const hex = selectedColor;
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        setOutput(`HEX: ${hex}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${Math.round((r/255)*360)}, 100%, 50%)\nTailwind Class: bg-[${hex}]`);
      } else if (id === '12') {
        setOutput(crypto.randomUUID());
      }
    } catch (err: any) {
      setOutput(`Execution Error: ${err.message}`);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 text-slate-300 space-y-8">
      <Link href="/" className="text-xs font-bold text-blue-400 hover:underline inline-flex items-center gap-1.5 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
        ← Back to Developer Suite
      </Link>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <h1 className="text-2xl font-extrabold text-white">{info.title}</h1>

        {id === '10' && (
          <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
            <input
              type="color"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              aria-label="Palette Color Selector"
              className="w-14 h-14 rounded-xl cursor-pointer bg-transparent border-0"
            />
            <div 
              className="flex-1 h-12 rounded-xl border border-slate-700 flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: selectedColor }}
            >
              Visual Color Preview ({selectedColor})
            </div>
          </div>
        )}

        {id === '11' && (
          <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <label htmlFor="ocr-file-input" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Upload Image for Real Text Extraction
            </label>
            <input
              id="ocr-file-input"
              type="file"
              accept="image/*"
              onChange={handleImageOCR}
              className="block w-full text-xs text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
            />
          </div>
        )}

        {id !== '11' && (
          <div className="space-y-2">
            <label htmlFor="payload-input" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Input Payload
            </label>
            <textarea
              id="payload-input"
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Payload Input Textarea"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white font-mono"
            />
            <button
              onClick={handleExecute}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-8 py-3.5 rounded-xl"
            >
              Execute
            </button>
          </div>
        )}

        {(output || loading) && (
          <div className="space-y-3 pt-6 border-t border-slate-800">
            <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider">Output Result</label>
            <pre className="bg-slate-950 border border-slate-800 p-5 rounded-2xl text-xs font-mono text-blue-400 overflow-x-auto whitespace-pre-wrap break-all">
              {output}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
