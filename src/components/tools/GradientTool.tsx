'use client';
import { useState } from 'react';
import { Palette, Copy, Check, RotateCcw, HelpCircle } from 'lucide-react';

export default function GradientTool() {
  const [color1, setColor1] = useState('#2563eb');
  const [color2, setColor2] = useState('#9333ea');
  const [angle, setAngle] = useState(135);
  const [copied, setCopied] = useState(false);

  const cssString = `background: linear-gradient(${angle}deg, ${color1}, ${color2});`;

  const copyCss = () => {
    navigator.clipboard.writeText(cssString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadPreset = () => {
    setColor1('#06b6d4');
    setColor2('#3b82f6');
    setAngle(90);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Palette className="text-blue-400" size={20} /> Gradient & Color Studio
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={loadPreset}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Preset
          </button>
          <button
            onClick={() => { setColor1('#2563eb'); setColor2('#9333ea'); setAngle(135); }}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#090d16] p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <label className="text-slate-400 block mb-1">Color 1</label>
          <input
            type="color"
            value={color1}
            onChange={(e) => setColor1(e.target.value)}
            className="w-full h-9 bg-slate-800 border border-slate-700 rounded cursor-pointer"
          />
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Color 2</label>
          <input
            type="color"
            value={color2}
            onChange={(e) => setColor2(e.target.value)}
            className="w-full h-9 bg-slate-800 border border-slate-700 rounded cursor-pointer"
          />
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Angle: {angle}°</label>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>
      </div>

      {/* Visual Canvas */}
      <div
        className="w-full h-36 rounded-xl border border-slate-800 shadow-inner transition-all"
        style={{ background: `linear-gradient(${angle}deg, ${color1}, ${color2})` }}
      />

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
          <HelpCircle size={16} className="text-blue-400" /> CSS Gradients Guide
        </h3>
        <p className="leading-relaxed">
          Linear gradients create smooth color transitions along a straight line angle, widely used for website hero banners, call-to-action buttons, and modern UI cards.
        </p>
      </div>
    </div>
  );
}
