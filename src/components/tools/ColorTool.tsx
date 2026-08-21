'use client';
import { useState } from 'react';
import { Palette, Copy, Check, RefreshCw } from 'lucide-react';

export default function ColorTool() {
  const [color1, setColor1] = useState('#3b82f6');
  const [color2, setColor2] = useState('#9333ea');
  const [angle, setAngle] = useState(90);
  const [copied, setCopied] = useState('');

  const gradientCss = `background: linear-gradient(${angle}deg, ${color1}, ${color2});`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

  return (
    <div className="space-y-4 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Palette className="text-blue-400" size={20} /> Gradient & Color Studio
        </h2>
        <button
          onClick={() => { setColor1(randomColor()); setColor2(randomColor()); }}
          className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1"
        >
          <RefreshCw size={14} /> Randomize
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3 bg-[#090d16] p-4 border border-slate-800 rounded-xl text-xs">
          <div className="flex justify-between items-center">
            <label className="text-slate-400 font-mono">Color 1</label>
            <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-8 h-8 rounded bg-transparent cursor-pointer" />
          </div>
          <div className="flex justify-between items-center">
            <label className="text-slate-400 font-mono">Color 2</label>
            <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-8 h-8 rounded bg-transparent cursor-pointer" />
          </div>
          <div className="space-y-1">
            <label className="text-slate-400 font-mono">Angle ({angle}°)</label>
            <input type="range" min="0" max="360" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-blue-500" />
          </div>
        </div>

        <div className="h-40 rounded-xl border border-slate-800 shadow-inner flex items-center justify-center font-mono text-sm font-bold text-white drop-shadow" style={{ background: `linear-gradient(${angle}deg, ${color1}, ${color2})` }}>
          Preview Canvas
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-slate-400">
          <span>Generated CSS Code</span>
          <button onClick={() => copyToClipboard(gradientCss, 'css')} className="text-blue-400 hover:underline flex items-center gap-1">
            {copied === 'css' ? <Check size={12} /> : <Copy size={12} />} Copy CSS
          </button>
        </div>
        <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-green-400">{gradientCss}</pre>
      </div>
    </div>
  );
}
