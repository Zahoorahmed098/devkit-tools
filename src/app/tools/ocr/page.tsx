'use client';

import { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { FileText, Upload, Copy, Download, Loader2, Check, RefreshCw } from 'lucide-react';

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
      
      // Fine-tune Tesseract parameters for layout preservation
      await worker.setParameters({
        tessedit_pageseg_mode: '1' as any, // Automatic page segmentation with OSD
      });

      setProgress('Extracting text & formatting structure...');
      const ret = await worker.recognize(image);
      
      // Clean up random standalone punctuation and consecutive empty lines
      const cleanedText = ret.data.text
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .join('\n\n');

      setText(cleanedText || 'No clear text detected in image.');
      await worker.terminate();
    } catch (err: any) {
      setText('Failed to process image OCR.');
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

  const downloadFile = (format: 'txt' | 'doc') => {
    if (!text) return;
    const mimeType = format === 'doc' ? 'application/msword' : 'text/plain';
    const extension = format === 'doc' ? 'doc' : 'txt';
    const blob = new Blob([text], { type: `${mimeType};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `extracted-ocr-text.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 p-4 sm:p-8 flex flex-col items-center font-sans">
      <div className="max-w-5xl w-full space-y-6">
        <header className="border-b border-slate-800 pb-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 text-white">
              <FileText className="text-blue-500" /> Image to Text & OCR Converter
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Extract formatted text from uploaded images client-side.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Upload & Image Panel */}
          <div className="border border-slate-800 rounded-xl p-4 bg-[#0d1322] flex flex-col items-center justify-center min-h-[350px]">
            {image ? (
              <div className="flex flex-col items-center w-full space-y-4">
                <img
                  src={image}
                  alt="Uploaded target"
                  className="max-h-[300px] w-auto object-contain rounded-lg border border-slate-800"
                />
                <div className="flex gap-3">
                  <label className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg cursor-pointer flex items-center gap-1.5 transition">
                    <RefreshCw size={14} /> Change Image
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <button
                    onClick={processImage}
                    disabled={loading}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-lg font-medium transition disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Convert to Text'}
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center cursor-pointer space-y-3 p-8 border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-xl w-full transition">
                <Upload className="w-10 h-10 text-slate-500" />
                <span className="text-sm font-medium text-slate-300">Upload Image File</span>
                <span className="text-xs text-slate-500">Supports JPG, PNG, WebP</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Output Display Panel */}
          <div className="border border-slate-800 rounded-xl p-4 bg-[#0d1322] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
              <span className="text-xs font-mono text-slate-400">Extracted Text Output</span>
              {text && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded flex items-center gap-1 transition"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    onClick={() => downloadFile('txt')}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded flex items-center gap-1 transition"
                  >
                    <Download size={14} /> TXT
                  </button>
                  <button
                    onClick={() => downloadFile('doc')}
                    className="text-xs bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 px-2.5 py-1 rounded flex items-center gap-1 transition"
                  >
                    <Download size={14} /> DOC
                  </button>
                </div>
              )}
            </div>

            <textarea
              readOnly
              value={loading ? progress : text}
              placeholder="Click 'Convert to Text' after uploading an image..."
              className="w-full flex-1 bg-transparent text-sm font-mono focus:outline-none resize-none min-h-[280px] text-slate-200 leading-relaxed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
