'use client';
import { useState } from 'react';
import { Layout, Copy, Check, RotateCcw, HelpCircle } from 'lucide-react';

export default function FlexboxGridTool() {
  const [flexDir, setFlexDir] = useState<'row' | 'column'>('row');
  const [justify, setJustify] = useState('justify-start');
  const [items, setItems] = useState('items-center');
  const [gap, setGap] = useState(4);
  const [copied, setCopied] = useState(false);

  const generatedCss = `display: flex;\nflex-direction: ${flexDir};\njustify-content: ${justify.replace('justify-', '')};\nalign-items: ${items.replace('items-', '')};\ngap: ${gap * 0.25}rem;`;

  const copyCss = () => {
    navigator.clipboard.writeText(generatedCss);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    setFlexDir('row');
    setJustify('justify-between');
    setItems('items-center');
    setGap(6);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Layout className="text-blue-400" size={20} /> Flexbox & Grid Visualizer
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={loadSample}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Preset
          </button>
          <button
            onClick={() => { setFlexDir('row'); setJustify('justify-start'); setItems('items-center'); setGap(4); }}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#090d16] p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <label className="text-slate-400 block mb-1">Direction</label>
          <select
            value={flexDir}
            onChange={(e: any) => setFlexDir(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
          >
            <option value="row">row</option>
            <option value="column">column</option>
          </select>
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Justify Content</label>
          <select
            value={justify}
            onChange={(e) => setJustify(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
          >
            <option value="justify-start">start</option>
            <option value="justify-center">center</option>
            <option value="justify-between">space-between</option>
            <option value="justify-end">end</option>
          </select>
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Align Items</label>
          <select
            value={items}
            onChange={(e) => setItems(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
          >
            <option value="items-start">start</option>
            <option value="items-center">center</option>
            <option value="items-end">end</option>
          </select>
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Gap: {gap}</label>
          <input
            type="range"
            min="0"
            max="8"
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div className="space-y-2">
        <span className="text-xs font-mono text-slate-400">Interactive Preview</span>
        <div className={`w-full h-44 bg-[#090d16] border border-slate-800 rounded-xl p-4 flex flex-${flexDir} ${justify} ${items} gap-${gap} overflow-hidden`}>
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">1</div>
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">2</div>
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">3</div>
        </div>
      </div>

      {/* Generated CSS Code */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">Generated CSS</span>
          <button onClick={copyCss} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
            {copied ? <Check size={12} /> : <Copy size={12} />} Copy CSS
          </button>
        </div>
        <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-green-400">
          {generatedCss}
        </pre>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> Understanding Flexbox Layouts
        </h3>
        <p className="leading-relaxed">
          CSS Flexbox provides a clean way to distribute space and align items along a single axis. Use <code>justify-content</code> to align items horizontally and <code>align-items</code> for vertical alignment.
        </p>
      </div>
    </div>
  );
}
