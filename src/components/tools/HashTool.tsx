'use client';
import { useState } from 'react';
import { Hash, Copy, Check, RefreshCw } from 'lucide-react';

export default function HashTool() {
  const [uuid, setUuid] = useState('');
  const [copied, setCopied] = useState('');

  const generateUuid = () => {
    const newUuid = crypto.randomUUID();
    setUuid(newUuid);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="space-y-4 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Hash className="text-blue-400" size={20} /> Cryptographic UUID v4 Generator
        </h2>
        <button onClick={generateUuid} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold flex items-center gap-1">
          <RefreshCw size={14} /> Generate UUID
        </button>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-mono text-slate-400">UUID v4 Result</span>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            value={uuid || 'Click Generate UUID above...'}
            className="w-full bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-purple-300 focus:outline-none"
          />
          <button
            onClick={() => copyToClipboard(uuid, 'uuid')}
            disabled={!uuid}
            className="px-4 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded-xl text-xs flex items-center gap-1"
          >
            {copied === 'uuid' ? <Check size={14} className="text-green-400" /> : <Copy size={14} />} Copy
          </button>
        </div>
      </div>
    </div>
  );
}
