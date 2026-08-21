'use client';
import { useState } from 'react';
import { Fingerprint, Copy, Check, RefreshCw, HelpCircle } from 'lucide-react';

export default function UuidTool() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generateUuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const handleGenerate = (num = count) => {
    const list: string[] = [];
    for (let i = 0; i < num; i++) {
      let id = generateUuid();
      if (uppercase) id = id.toUpperCase();
      list.push(id);
    }
    setUuids(list);
  };

  const copySingle = (uuid: string, idx: number) => {
    navigator.clipboard.writeText(uuid);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Fingerprint className="text-blue-400" size={20} /> UUID v4 Generator
        </h2>
        <button
          onClick={() => handleGenerate(5)}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white flex items-center gap-1"
        >
          <RefreshCw size={14} /> Generate Batch
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-[#090d16] p-4 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Quantity:</span>
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2 py-1 focus:outline-none"
          >
            <option value={1}>1 UUID</option>
            <option value={5}>5 UUIDs</option>
            <option value={10}>10 UUIDs</option>
            <option value={20}>20 UUIDs</option>
          </select>
        </div>

        <label className="flex items-center gap-2 cursor-pointer text-slate-300 select-none">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0"
          />
          Uppercase Formatting
        </label>
      </div>

      {uuids.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Generated UUIDs ({uuids.length})</span>
            <button
              onClick={copyAll}
              className="text-xs text-blue-400 hover:underline flex items-center gap-1"
            >
              {copiedAll ? <Check size={12} /> : <Copy size={12} />} Copy All
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {uuids.map((uuid, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-[#090d16] border border-slate-800 rounded-xl font-mono text-xs text-green-400"
              >
                <span>{uuid}</span>
                <button
                  onClick={() => copySingle(uuid, idx)}
                  className="text-slate-400 hover:text-slate-200 p-1"
                >
                  {copiedIndex === idx ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> What is a UUID v4?
        </h3>
        <p className="leading-relaxed">
          A Universally Unique Identifier (UUID) version 4 is a 128-bit number generated using random numbers. It is standard across web platforms, database keys, and tracking IDs because the probability of generating a duplicate key is practically zero.
        </p>
      </div>
    </div>
  );
}
