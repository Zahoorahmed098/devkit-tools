'use client';
import { useState } from 'react';
import { Copy, Check, FileCode, Upload, HelpCircle } from 'lucide-react';

export default function Base64Tool() {
  const [text, setText] = useState('');
  const [encoded, setEncoded] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);

  const sampleText = 'Welcome to DevKit Tools! Fast & Private Browser Utilities.';

  const processText = (val: string, currentMode = mode) => {
    setText(val);
    try {
      if (!val) {
        setEncoded('');
        return;
      }
      if (currentMode === 'encode') {
        setEncoded(btoa(val));
      } else {
        setEncoded(atob(val));
      }
    } catch (e) {
      setEncoded('Error: Invalid string for decoding.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setEncoded(event.target?.result as string);
    reader.readAsDataURL(file);
  };

  const copyResult = () => {
    navigator.clipboard.writeText(encoded);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileCode className="text-blue-400" size={20} /> Base64 Encoder & Decoder
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setMode('encode'); processText(sampleText, 'encode'); }}
            className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Sample
          </button>
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg text-xs">
            <button
              onClick={() => { setMode('encode'); processText(text, 'encode'); }}
              className={`px-3 py-1 rounded-md ${mode === 'encode' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
            >
              Encode
            </button>
            <button
              onClick={() => { setMode('decode'); processText(text, 'decode'); }}
              className={`px-3 py-1 rounded-md ${mode === 'decode' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
            >
              Decode
            </button>
          </div>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => processText(e.target.value)}
        placeholder={mode === 'encode' ? 'Enter text or click Load Sample...' : 'Paste Base64 string to decode...'}
        className="w-full h-32 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-blue-300 focus:outline-none focus:border-blue-500"
      />

      <div className="flex justify-between items-center">
        <label className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-lg cursor-pointer flex items-center gap-1">
          <Upload size={14} /> Image to Base64
          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
        </label>
        <button
          onClick={copyResult}
          disabled={!encoded}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-semibold rounded-lg flex items-center gap-1"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />} Copy Result
        </button>
      </div>

      <div className="space-y-1">
        <span className="text-xs font-mono text-slate-400">Result String</span>
        <textarea
          readOnly
          value={encoded}
          className="w-full h-32 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-green-400 focus:outline-none"
        />
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> What is Base64 Encoding?
        </h3>
        <p className="leading-relaxed">
          Base64 encoding converts binary data or custom text into a plain 64-character ASCII format. This ensures that data remains intact when transferred across web servers, email clients, and API endpoints without corruption.
        </p>
      </div>
    </div>
  );
}
