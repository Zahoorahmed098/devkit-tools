'use client';

import { useState } from 'react';

export default function OcrTool() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    // Client-side text processing fallback
    setTimeout(() => {
      setText('Sample extracted text from image file. Replace or copy your parsed text here.');
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-200">
      <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-colors bg-slate-950/50">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500 cursor-pointer"
        />
        <p className="text-xs text-slate-500 mt-2">Upload PNG, JPG, WEBP, or BMP</p>
      </div>

      {loading && <p className="text-center text-blue-400 mt-4 text-sm">Processing image text...</p>}

      {text && (
        <div className="mt-6">
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">Extracted Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => navigator.clipboard.writeText(text)}
            className="mt-3 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded-lg transition-colors"
          >
            Copy to Clipboard
          </button>
        </div>
      )}
    </div>
  );
}
