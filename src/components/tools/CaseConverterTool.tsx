'use client';
import { useState } from 'react';
import { Type, Copy, Check, RotateCcw, HelpCircle } from 'lucide-react';

export default function CaseConverterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const sampleText = 'Developer Tools Suite. Fast, Private Browser Utilities for Web Engineers!';

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readTime = Math.ceil(wordCount / 200);

  const convertCase = (type: 'upper' | 'lower' | 'title' | 'camel' | 'snake' | 'kebab') => {
    if (!text) return;
    let converted = text;

    switch (type) {
      case 'upper':
        converted = text.toUpperCase();
        break;
      case 'lower':
        converted = text.toLowerCase();
        break;
      case 'title':
        converted = text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase());
        break;
      case 'camel':
        converted = text
          .toLowerCase()
          .replace(/[^a border-b border-slate-800-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
        break;
      case 'snake':
        converted = text.trim().toLowerCase().replace(/\s+/g, '_');
        break;
      case 'kebab':
        converted = text.trim().toLowerCase().replace(/\s+/g, '-');
        break;
    }
    setText(converted);
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Type className="text-blue-400" size={20} /> Text & Case Converter
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setText(sampleText)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Sample
          </button>
          <button
            onClick={() => setText('')}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
          >
            <RotateCcw size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#090d16] border border-slate-800 p-3 rounded-xl text-center">
          <div className="text-lg font-bold text-blue-400 font-mono">{wordCount}</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Words</div>
        </div>
        <div className="bg-[#090d16] border border-slate-800 p-3 rounded-xl text-center">
          <div className="text-lg font-bold text-purple-400 font-mono">{charCount}</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Characters</div>
        </div>
        <div className="bg-[#090d16] border border-slate-800 p-3 rounded-xl text-center">
          <div className="text-lg font-bold text-green-400 font-mono">{readTime}m</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Est. Read Time</div>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text or click Load Sample..."
        className="w-full h-36 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-200 focus:outline-none focus:border-blue-500"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => convertCase('upper')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">UPPERCASE</button>
        <button onClick={() => convertCase('lower')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">lowercase</button>
        <button onClick={() => convertCase('title')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">Title Case</button>
        <button onClick={() => convertCase('camel')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">camelCase</button>
        <button onClick={() => convertCase('snake')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">snake_case</button>
        <button onClick={() => convertCase('kebab')} className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg">kebab-case</button>
        
        <button
          onClick={copyText}
          disabled={!text}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-semibold rounded-lg flex items-center gap-1 ml-auto"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />} Copy
        </button>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> Case Conversions Explained
        </h3>
        <p className="leading-relaxed">
          Switching text casing quickly is vital when creating code variables (e.g., <code>camelCase</code> in JS, <code>snake_case</code> in Python), formatting database tables, or cleaning up article titles.
        </p>
      </div>
    </div>
  );
}
