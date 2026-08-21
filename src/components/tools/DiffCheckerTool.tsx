'use client';
import { useState } from 'react';
import { FileDiff, Copy, Check, RotateCcw, HelpCircle } from 'lucide-react';

export default function DiffCheckerTool() {
  const [original, setOriginal] = useState('{\n  "appName": "DevKit",\n  "version": "1.0.0",\n  "debug": false\n}');
  const [modified, setModified] = useState('{\n  "appName": "DevKit Tools",\n  "version": "1.1.0",\n  "debug": true,\n  "adSense": true\n}');
  const [copied, setCopied] = useState(false);

  const origLines = original.split('\n');
  const modLines = modified.split('\n');
  const maxLines = Math.max(origLines.length, modLines.length);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setOriginal('// Initial Configuration\nconst PORT = 3000;\nconst HOST = "localhost";\nconst SSL = false;');
    setModified('// Production Configuration\nconst PORT = 8080;\nconst HOST = "0.0.0.0";\nconst SSL = true;\nconst TIMEOUT = 5000;');
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileDiff className="text-blue-400" size={20} /> Text & Code Diff Checker
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={loadSample}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 font-semibold text-white rounded-lg text-xs"
          >
            Load Sample
          </button>
          <button
            onClick={() => { setOriginal(''); setModified(''); }}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
          >
            <RotateCcw size={14} /> Clear Both
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original Text */}
        <div className="space-y-1">
          <label className="text-xs font-mono text-slate-400">Original Text / Code</label>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder="Paste original text here..."
            className="w-full h-40 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Modified Text */}
        <div className="space-y-1">
          <label className="text-xs font-mono text-slate-400">Modified Text / Code</label>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            placeholder="Paste modified text here..."
            className="w-full h-40 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-300 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Visual Diff Output */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">Line-by-Line Comparison</span>
          <button
            onClick={() => copyToClipboard(`--- Original\n${original}\n\n+++ Modified\n${modified}`)}
            className="text-xs text-blue-400 hover:underline flex items-center gap-1"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />} Copy Diff
          </button>
        </div>

        <div className="bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs overflow-x-auto max-h-60 space-y-1">
          {Array.from({ length: maxLines }).map((_, idx) => {
            const orig = origLines[idx] ?? '';
            const mod = modLines[idx] ?? '';

            let lineStyle = 'text-slate-400';
            let prefix = ' ';

            if (orig !== mod) {
              if (orig === '') {
                lineStyle = 'bg-green-500/10 text-green-400 border-l-2 border-green-500 pl-2';
                prefix = '+';
              } else if (mod === '') {
                lineStyle = 'bg-red-500/10 text-red-400 border-l-2 border-red-500 pl-2';
                prefix = '-';
              } else {
                lineStyle = 'bg-yellow-500/10 text-yellow-300 border-l-2 border-yellow-500 pl-2';
                prefix = '~';
              }
            }

            return (
              <div key={idx} className={`py-0.5 rounded ${lineStyle} flex gap-2`}>
                <span className="text-slate-600 select-none w-6 text-right">{idx + 1}</span>
                <span className="font-bold select-none">{prefix}</span>
                <span className="whitespace-pre-wrap flex-1">{mod || orig || ' '}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> How Diff Comparison Works
        </h3>
        <ul className="list-disc list-inside space-y-1 pl-1">
          <li><span className="text-green-400 font-bold">+ Plus Sign:</span> Highlights newly added lines of text or code.</li>
          <li><span className="text-yellow-300 font-bold">~ Tilde:</span> Indicates modified lines containing altered words or parameters.</li>
          <li><span className="text-red-400 font-bold">- Minus Sign:</span> Shows lines removed from the original snippet.</li>
        </ul>
      </div>
    </div>
  );
}
