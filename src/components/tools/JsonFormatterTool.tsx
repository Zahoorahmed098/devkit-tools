'use client';
import { useState } from 'react';
import { Copy, Check, Upload, Code, Trash2, HelpCircle } from 'lucide-react';

export default function JsonFormatterTool() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [tsOutput, setTsOutput] = useState('');

  const sampleJSON = JSON.stringify(
    {
      app: 'DevKit Tools',
      version: 1.0,
      active: true,
      features: ['JSON Prettifier', 'TypeScript Generator', 'Minifier'],
      user: { name: 'Alex', role: 'Developer' }
    },
    null,
    2
  );

  const formatJSON = (indent = 2) => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, indent));
      setError('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const generateTypeScript = () => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      let ts = 'interface RootObject {\n';
      for (const key in parsed) {
        const type = Array.isArray(parsed[key])
          ? 'any[]'
          : typeof parsed[key];
        ts += `  ${key}: ${type};\n`;
      }
      ts += '}';
      setTsOutput(ts);
      setError('');
    } catch (err: any) {
      setError('Invalid JSON for TS conversion');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setInput(event.target?.result as string);
    reader.readAsText(file);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Code className="text-blue-400" size={20} /> JSON Studio & TS Generator
        </h2>
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => { setInput(sampleJSON); setError(''); }}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-lg text-white"
          >
            Load Sample
          </button>
          <label className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer flex items-center gap-1">
            <Upload size={14} /> Upload
            <input type="file" accept=".json,.txt" onChange={handleFileUpload} className="hidden" />
          </label>
          <button
            onClick={() => { setInput(''); setTsOutput(''); setError(''); }}
            className="px-2.5 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg flex items-center gap-1"
          >
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste raw JSON or click 'Load Sample' above..."
        className="w-full h-52 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-blue-300 focus:outline-none focus:border-blue-500"
      />

      {error && <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-lg">{error}</div>}

      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => formatJSON(2)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-xs font-semibold rounded-lg">
          Prettify (2 Spaces)
        </button>
        <button onClick={() => formatJSON(0)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">
          Minify JSON
        </button>
        <button onClick={generateTypeScript} className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-xs font-semibold rounded-lg">
          Convert to TypeScript
        </button>
        <button onClick={() => copyToClipboard(input)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg flex items-center gap-1 ml-auto">
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />} Copy JSON
        </button>
      </div>

      {tsOutput && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Generated TypeScript Interface</span>
            <button onClick={() => copyToClipboard(tsOutput)} className="text-blue-400 hover:underline">Copy TS</button>
          </div>
          <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-green-400 overflow-x-auto">
            {tsOutput}
          </pre>
        </div>
      )}

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> How to use JSON Studio
        </h3>
        <ul className="list-disc list-inside space-y-1 pl-1">
          <li><strong>Prettify:</strong> Reformats messy or single-line JSON data into clean, readable code with proper spacing.</li>
          <li><strong>Minify:</strong> Strips all spaces and line breaks to compress JSON file size for fast network transfers.</li>
          <li><strong>TypeScript Generator:</strong> Creates type declarations for Next.js or React applications directly from raw data.</li>
        </ul>
      </div>
    </div>
  );
}
