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
  { id: 'compiler', name: 'Multi-Language Code Compiler', desc: 'Execute Python, JS, C++, and Java with real-time split-screen error output.', icon: Terminal, category: 'DEVELOPER' },
  { id: 'ocr', name: 'Image to Text & OCR Converter', desc: 'Extract text from images, convert JPG to PDF/Word/Excel using Tesseract.', icon: FileText, category: 'UTILITY' },
  { id: 'json-formatter', name: 'JSON Studio & TS Generator', desc: 'Format, validate, minify JSON, and generate TypeScript interfaces.', icon: FileJson, category: 'DEVELOPER' },
  { id: 'base64', name: 'Base64 Encoder & Decoder', desc: 'Encode and decode Base64 strings, or convert image files to Data URLs.', icon: Code2, category: 'DEVELOPER' },
  { id: 'jwt', name: 'JWT Token Inspector', desc: 'Decode, inspect header/payload, and check expiry of JWTs.', icon: ShieldCheck, category: 'SECURITY' },
  { id: 'hash-generator', name: 'UUID & Hash Generator', desc: 'Generate MD5, SHA256, SHA512, and UUID v4 tokens instantly.', icon: ShieldCheck, category: 'SECURITY' },
  { id: 'flexbox', name: 'Flexbox & Grid Builder', desc: 'Visual CSS layout builder with instant CSS copy-paste output.', icon: Layout, category: 'DESIGN' },
  { id: 'glassmorphism', name: 'Glassmorphism Generator', desc: 'Customize backdrop blur, opacity, and borders with live CSS preview.', icon: Layers, category: 'DESIGN' },
  { id: 'color-studio', name: 'Gradient & Color Studio', desc: 'Generate CSS gradients, extract palette, and convert color formats.', icon: Palette, category: 'DESIGN' },
  { id: 'diff-checker', name: 'Text & Code Diff Checker', desc: 'Compare text and code side-by-side with line highlight detection.', icon: FileCode, category: 'DEVELOPER' },
  { id: 'markdown-studio', name: 'Markdown Studio & Editor', desc: 'Live split-screen markdown editor with full HTML/PDF preview.', icon: FileText, category: 'WRITING' },
  { id: 'text-converter', name: 'Text & Case Utility', desc: 'Change case, clean extra spaces, count words, and analyze text metrics.', icon: Type, category: 'UTILITY' },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.error || `HTTP ${res.status}: Failed to process response.` },
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Network failure: ${err.message || 'Failed to reach /api/chat'}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      <header className="border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Code2 size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">DevKit Tools</h1>
            <p className="text-xs text-slate-400">12 Free Client-Side Utilities</p>
          </div>
        </div>
        <span className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-medium">
          AdSense Ready
        </span>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 flex flex-col items-center">
        <div className="text-center space-y-3 max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            12 Lightning-Fast Developer & Design Tools
          </h2>
          <p className="text-sm text-slate-400">
            Free client-side browser utilities designed to make your web workflow faster. No data leaves your device.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.id}
                href={`/tools/${tool.id}`}
                className="group relative bg-[#0d1322] border border-slate-800/80 hover:border-blue-500/50 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-mono tracking-wider text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded uppercase">
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-100 group-hover:text-blue-400 transition-colors duration-200">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center text-xs font-medium text-blue-400 gap-1 group-hover:translate-x-1 transition-transform duration-200">
                  Launch Tool <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
          >
            <Sparkles size={16} />
            AI Assistant
          </button>
        ) : (
          <div className="w-[330px] sm:w-[380px] h-[460px] bg-[#0d1322] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles size={16} className="text-blue-400" />
                DevKit Assistant
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {messages.length === 0 && (
                <div className="text-center text-slate-500 my-auto py-8">
                  Ask a question to start the conversation.
                </div>
              )}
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
                    <Loader2 size={14} className="animate-spin" /> Fetching response...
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
                className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold disabled:opacity-50 transition"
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
