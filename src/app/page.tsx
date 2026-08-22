'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Code2,
  Sparkles,
  Type,
  FileJson,
  ArrowRight,
  Terminal,
  FileText,
  ShieldCheck,
  Palette,
  Layout,
  Layers,
  FileCode,
  X,
  Send,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';

const TOOLS = [
  { id: 'compiler', name: 'Multi-Language Code Compiler', desc: 'Execute code with real-time output.', icon: Terminal, category: 'DEVELOPER' },
  { id: 'ocr', name: 'Image to Text & OCR Converter', desc: 'Extract text client-side.', icon: FileText, category: 'UTILITY' },
  { id: 'json-formatter', name: 'JSON Studio & TS Generator', desc: 'Format JSON and output TS types.', icon: FileJson, category: 'DEVELOPER' },
  { id: 'base64', name: 'Base64 Encoder & Decoder', desc: 'Encode and decode Base64 strings.', icon: Code2, category: 'DEVELOPER' },
  { id: 'jwt', name: 'JWT Token Inspector', desc: 'Inspect header and payload.', icon: ShieldCheck, category: 'SECURITY' },
  { id: 'hash-generator', name: 'UUID & Hash Generator', desc: 'Generate MD5, SHA256, UUIDs.', icon: ShieldCheck, category: 'SECURITY' },
  { id: 'flexbox', name: 'Flexbox & Grid Builder', desc: 'Visual CSS layout builder.', icon: Layout, category: 'DESIGN' },
  { id: 'glassmorphism', name: 'Glassmorphism Generator', desc: 'Backdrop blur & CSS previews.', icon: Layers, category: 'DESIGN' },
  { id: 'color-studio', name: 'Gradient & Color Studio', desc: 'Generate CSS gradients.', icon: Palette, category: 'DESIGN' },
  { id: 'diff-checker', name: 'Text & Code Diff Checker', desc: 'Compare side-by-side text/code.', icon: FileCode, category: 'DEVELOPER' },
  { id: 'markdown-studio', name: 'Markdown Studio & Editor', desc: 'Live split-screen editor.', icon: FileText, category: 'WRITING' },
  { id: 'text-converter', name: 'Text & Case Utility', desc: 'Change case & count metrics.', icon: Type, category: 'UTILITY' },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Hello! How can I help you today?' },
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    const updatedMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.error || 'Failed to get response.' },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Network error. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      <header className="border-b border-slate-800 bg-[#090d16] sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Code2 size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">DevKit Tools</h1>
            <p className="text-xs text-slate-400">12 Free Utilities</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 flex flex-col items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.id}
                href={`/tools/${tool.id}`}
                className="bg-[#0d1322] border border-slate-800 hover:border-blue-500/50 rounded-xl p-5 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-100">{tool.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{tool.desc}</p>
                </div>
                <div className="mt-6 flex items-center text-xs font-medium text-blue-400 gap-1">
                  Launch Tool <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {/* Floating Interactive Widget */}
      <div className="fixed bottom-4 right-4 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg transition"
          >
            <Sparkles size={16} /> DevKit AI
          </button>
        ) : (
          <div className="w-[320px] sm:w-[360px] h-[450px] bg-[#0d1322] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles size={16} className="text-blue-400" /> DevKit AI
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-200 border border-slate-700/50'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 p-3 rounded-xl text-slate-400 flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" /> Thinking...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask DevKit AI..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded-lg text-xs font-semibold disabled:opacity-50 transition"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
