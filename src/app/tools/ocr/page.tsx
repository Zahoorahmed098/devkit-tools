'use client';

import { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { FileText, Upload, Copy, Download, Loader2, Check } from 'lucide-react';

export default function OCRTool() {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setText('');
    }
  };

  const processImage = async () => {
    if (!image) return;
    setLoading(true);
    setProgress('Initializing OCR engine...');

    try {
      const worker = await createWorker('eng');
      setProgress('Extracting text from image...');
      const ret = await worker.recognize(image);
      setText(ret.data.text);
      await worker.terminate();
    } catch (err: any) {
      setText('Failed to extract text from image.');
    } finally {
      setLoading(false);
      setProgress('');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'extracted-text.txt';
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 flex flex-col items-center">
      <div className="max-w-4xl w-full space-y-6">
        <header className="border-b border-zinc-800 pb-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="text-blue-500" /> Image to Text & OCR Converter
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Extract editable text from images entirely in your browser. No server uploads.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-zinc-800 rounded-xl p-4 bg-zinc-900 flex flex-col items-center justify-center min-h-[300px]">
            {image ? (
              <img src={image} alt="Uploaded preview" className="max-h-[260px] object-contain rounded-lg" />
            ) : (
              <label className="flex flex-col items-center cursor-pointer space-y-2">
                <Upload className="w-10 h-10 text-zinc-500" />
                <span className="text-sm text-zinc-400">Click to upload JPG, PNG, or WebP</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
            {image && (
              <div className="flex gap-3 mt-4">
                <label className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-md cursor-pointer">
                  Change Image
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                <button
                  onClick={processImage}
                  disabled={loading}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-1.5 rounded-md font-medium disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Convert to Text'}
                </button>
              </div>
            )}
          </div>

          <div className="border border-zinc-800 rounded-xl p-4 bg-zinc-900 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
              <span className="text-xs font-mono text-zinc-400">Extracted Output</span>
              {text && (
                <div className="flex items-center gap-2">
                  <button onClick={copyToClipboard} className="text-zinc-400 hover:text-white p-1">
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button onClick={downloadTxt} className="text-zinc-400 hover:text-white p-1">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            <textarea
              readOnly
              value={loading ? progress : text}
              placeholder="Click 'Convert to Text' after uploading an image..."
              className="w-full flex-1 bg-transparent text-sm font-mono focus:outline-none resize-none min-h-[220px] text-zinc-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
