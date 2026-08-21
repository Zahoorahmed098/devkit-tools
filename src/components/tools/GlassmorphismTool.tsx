'use client';
import { useState } from 'react';
import { Sparkles, Copy, Check, RotateCcw, HelpCircle } from 'lucide-react';

export default function GlassmorphismTool() {
  const [blur, setBlur] = useState(10);
  const [opacity, setOpacity] = useState(0.2);
  const [border, setBorder] = useState(0.1);
  const [copied, setCopied] = useState(false);

  const glassStyle = {
    background: `rgba(255, 255, 255, ${opacity})`,
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    border: `1px solid rgba(255, 255, 255, ${border})`,
  };

  const cssString = `background: rgba(255, 255, 255, ${opacity});\nbackdrop-filter: blur(${blur}px);\n-webkit-backdrop-filter: blur(${blur}px);\nborder: 1px solid rgba(255, 255, 255, ${border});\nborder-radius: 16px;`;

  const copyCss = () => {
    navigator.clipboard.writeText(cssString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadPreset = () => {
    setBlur(16);
    setOpacity(0.15);
    setBorder(0.25);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="text-blue-400" size={20} /> Glassmorphism Studio
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={loadPreset}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Preset
          </button>
          <button
            onClick={() => { setBlur(10); setOpacity(0.2); setBorder(0.1); }}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#090d16] p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <label className="text-slate-400 block mb-1">Blur Radius: {blur}px</label>
          <input
            type="range"
            min="0"
            max="30"
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Transparency: {opacity}</label>
          <input
            type="range"
            min="0.05"
            max="0.8"
            step="0.05"
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Border Opacity: {border}</label>
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.05"
            value={border}
            onChange={(e) => setBorder(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>
      </div>

      {/* Preview Card */}
      <div className="relative w-full h-48 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 rounded-xl p-6 flex items-center justify-center overflow-hidden">
        <div style={glassStyle} className="p-6 rounded-2xl max-w-xs text-center shadow-2xl">
          <h3 className="font-bold text-white text-base">Frosted Glass Effect</h3>
          <p className="text-xs text-slate-200 mt-1">Modern visual overlay for web components.</p>
        </div>
      </div>

      {/* Code */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">Generated CSS</span>
          <button onClick={copyCss} className="text-xs text-blue-400 hover:underline flex items-center gap-1">
            {copied ? <Check size={12} /> : <Copy size={12} />} Copy CSS
          </button>
        </div>
        <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-green-400">
          {cssString}
        </pre>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> What is Glassmorphism?
        </h3>
        <p className="leading-relaxed">
          Glassmorphism creates a translucent, frosted-glass effect using CSS <code>backdrop-filter</code> and soft white borders over colorful backgrounds.
        </p>
      </div>
    </div>
  );
}
