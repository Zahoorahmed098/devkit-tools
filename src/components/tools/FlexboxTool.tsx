'use client';
import { useState } from 'react';
import { LayoutGrid, Copy, Check, Plus, Minus } from 'lucide-react';

export default function FlexboxTool() {
  const [mode, setMode] = useState<'flex' | 'grid'>('flex');
  const [flexDirection, setFlexDirection] = useState<'row' | 'column'>('row');
  const [justifyContent, setJustifyContent] = useState('center');
  const [alignItems, setAlignItems] = useState('center');
  const [gap, setGap] = useState(16);
  const [columns, setColumns] = useState(3);
  const [itemCount, setItemCount] = useState(4);
  const [copied, setCopied] = useState(false);

  const getCssCode = () => {
    if (mode === 'flex') {
      return `display: flex;\nflex-direction: ${flexDirection};\njustify-content: ${justifyContent};\nalign-items: ${alignItems};\ngap: ${gap}px;`;
    }
    return `display: grid;\ngrid-template-columns: repeat(${columns}, minmax(0, 1fr));\ngap: ${gap}px;\nalign-items: ${alignItems};`;
  };

  const copyCss = () => {
    navigator.clipboard.writeText(getCssCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <LayoutGrid className="text-blue-400" size={20} /> CSS Flexbox & Grid Playground
        </h2>
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg text-xs">
          <button
            onClick={() => setMode('flex')}
            className={`px-3 py-1 rounded-md ${mode === 'flex' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Flexbox
          </button>
          <button
            onClick={() => setMode('grid')}
            className={`px-3 py-1 rounded-md ${mode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Grid
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4 bg-[#090d16] p-4 border border-slate-800 rounded-xl text-xs">
          {mode === 'flex' ? (
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">Flex Direction</label>
              <select
                value={flexDirection}
                onChange={(e) => setFlexDirection(e.target.value as any)}
                className="w-full bg-[#111827] border border-slate-800 rounded-lg p-2 text-slate-200"
              >
                <option value="row">row</option>
                <option value="column">column</option>
                <option value="row-reverse">row-reverse</option>
                <option value="column-reverse">column-reverse</option>
              </select>
            </div>
          ) : (
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">Grid Columns ({columns})</label>
              <input
                type="range"
                min="1"
                max="6"
                value={columns}
                onChange={(e) => setColumns(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-slate-400 font-mono">Justify Content</label>
            <select
              value={justifyContent}
              onChange={(e) => setJustifyContent(e.target.value)}
              className="w-full bg-[#111827] border border-slate-800 rounded-lg p-2 text-slate-200"
            >
              <option value="flex-start">flex-start / start</option>
              <option value="center">center</option>
              <option value="flex-end">flex-end / end</option>
              <option value="space-between">space-between</option>
              <option value="space-around">space-around</option>
              <option value="space-evenly">space-evenly</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-mono">Align Items</label>
            <select
              value={alignItems}
              onChange={(e) => setAlignItems(e.target.value)}
              className="w-full bg-[#111827] border border-slate-800 rounded-lg p-2 text-slate-200"
            >
              <option value="stretch">stretch</option>
              <option value="flex-start">flex-start / start</option>
              <option value="center">center</option>
              <option value="flex-end">flex-end / end</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-mono">Gap ({gap}px)</label>
            <input
              type="range"
              min="0"
              max="48"
              value={gap}
              onChange={(e) => setGap(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-800">
            <span className="text-slate-400 font-mono">Box Items</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setItemCount(Math.max(1, itemCount - 1))}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-md"
              >
                <Minus size={12} />
              </button>
              <span className="font-bold">{itemCount}</span>
              <button
                onClick={() => setItemCount(Math.min(12, itemCount + 1))}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-md"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Live Visual Canvas & Output */}
        <div className="lg:col-span-2 space-y-4">
          <div
            className="w-full h-64 bg-[#090d16] border border-slate-800 rounded-xl p-4 overflow-auto"
            style={
              mode === 'flex'
                ? {
                    display: 'flex',
                    flexDirection,
                    justifyContent,
                    alignItems,
                    gap: `${gap}px`,
                  }
                : {
                    display: 'grid',
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    gap: `${gap}px`,
                    alignItems,
                  }
            }
          >
            {Array.from({ length: itemCount }).map((_, i) => (
              <div
                key={i}
                className="min-w-[60px] min-h-[60px] p-3 bg-blue-600/20 border border-blue-500/40 text-blue-400 font-mono font-bold text-xs rounded-lg flex items-center justify-center shadow-lg"
              >
                Box {i + 1}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Generated CSS Code</span>
              <button
                onClick={copyCss}
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />} Copy CSS
              </button>
            </div>
            <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-green-400">
              {getCssCode()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
