'use client';
import { useState } from 'react';
import { Type, Copy, Check } from 'lucide-react';

export default function TextConverterTool() {
  const [text, setText] = useState('Welcome to DevKit Utilities. Convert case and count metrics instantly!');
  const [copied, setCopied] = useState(false);

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const readingTime = Math.ceil(wordCount / 200);

  const convertUpper = () => setText(text.toUpperCase());
  const convertLower = () => setText(text.toLowerCase());
  const convertTitle = () => {
    setText(
      text.toLowerCase().replace(/(?:^|\s)\w/g, (match) => match.toUpperCase())
    );
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Type className="text-blue-400" size={22} />
          Text & Case Converter
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Convert letter cases and calculate word counts, character limits, and reading times.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3 p-3 bg-[#0d1322] border border-slate-800 rounded-xl text-center">
        <div>
          <span className="block text-xs text-slate-400">Words</span>
          <span className="text-lg font-bold text-white">{wordCount}</span>
        </div>
        <div>
          <span className="block text-xs text-slate-400">Characters</span>
          <span className="text-lg font-bold text-white">{charCount}</span>
        </div>
        <div>
          <span className="block text-xs text-slate-400">Read Time</span>
          <span className="text-lg font-bold text-white">~{readingTime} min</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={convertUpper}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg font-medium border border-slate-700 transition-all"
        >
          UPPERCASE
        </button>
        <button
          onClick={convertLower}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg font-medium border border-slate-700 transition-all"
        >
          lowercase
        </button>
        <button
          onClick={convertTitle}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg font-medium border border-slate-700 transition-all"
        >
          Title Case
        </button>
        <button
          onClick={copyToClipboard}
          className="ml-auto text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded-lg font-medium flex items-center gap-1.5 transition-all"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy Text'}
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text here..."
        className="w-full h-64 p-4 bg-[#080c14] border border-slate-800 rounded-xl font-mono text-xs text-slate-200 focus:outline-none focus:border-blue-500/50 resize-none"
      />
    </div>
  );
}
