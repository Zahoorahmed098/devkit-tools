'use client';
import { useState } from 'react';
import { FileText, Copy, Check, Trash2, HelpCircle } from 'lucide-react';

export default function MarkdownTool() {
  const sampleMarkdown = `# Welcome to DevKit Tools

## Features Overview
* **Client-Side Rendering:** Everything runs locally inside your browser.
* **Privacy-Focused:** No logs or data saved to external servers.
* **Fast Utility:** Lightweight layout engineered for speed.

### Sample Code Block
\`\`\`javascript
const greeting = "Hello World!";
console.log(greeting);
\`\`\`

> *Pro tip: Use Markdown formatting to generate instant previews for documentation!*
`;

  const [md, setMd] = useState(sampleMarkdown);
  const [copied, setCopied] = useState(false);

  const renderPreview = (text: string) => {
    return text
      .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold my-2 text-slate-200">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold my-2 text-slate-100">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-xl font-bold my-3 text-blue-400">$1</h1>')
      .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-blue-500 pl-3 my-2 italic text-slate-400">$1</blockquote>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="bg-slate-800 text-green-400 px-1 py-0.5 rounded font-mono">$1</code>')
      .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/\n$/gim, '<br />');
  };

  const copyMarkdown = () => {
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="text-blue-400" size={20} /> Markdown Live Editor
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMd(sampleMarkdown)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Sample
          </button>
          <button
            onClick={() => setMd('')}
            className="px-2.5 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg text-xs flex items-center gap-1"
          >
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Markdown Source</span>
            <button
              onClick={copyMarkdown}
              className="text-xs text-blue-400 hover:underline flex items-center gap-1"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />} Copy Raw
            </button>
          </div>
          <textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            placeholder="Type markdown syntax here..."
            className="w-full h-64 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-blue-300 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Live Preview */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-slate-400">Rich HTML Preview</span>
          <div
            className="w-full h-64 bg-[#090d16] border border-slate-800 rounded-xl p-4 overflow-y-auto text-xs text-slate-300 leading-relaxed space-y-1"
            dangerouslySetInnerHTML={{ __html: renderPreview(md) }}
          />
        </div>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> Markdown Syntax Cheat Sheet
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] font-mono">
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700/50"># Heading 1</div>
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700/50">**Bold Text**</div>
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700/50">* Italic Text</div>
          <div className="bg-slate-800/50 p-2 rounded border border-slate-700/50">[Link](url)</div>
        </div>
      </div>
    </div>
  );
}
