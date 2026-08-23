'use client';
import React, { useState, useRef, useEffect } from 'react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<{ role: string; text: string; image?: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am DevKit AI Diagnostics. Ask me about tools #1 through #12 or upload a screenshot to diagnose layout or utility execution issues.'
    }
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !image) || loading) return;

    const userText = input.trim();
    const currentImg = image;
    const newMessages = [...messages, { role: 'user', text: userText, image: currentImg || undefined }];
    
    setMessages(newMessages);
    setInput('');
    setImage(null);
    setImageName('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({
            role: m.role,
            text: m.text,
            image: m.image
          }))
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.text || 'No response returned from AI.' }]);
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'assistant', text: `Connection error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border border-blue-400/40 transition transform hover:scale-105"
        >
          <span className="text-sm">💬</span> DevKit AI Diagnostics
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-[92vw] sm:w-96 h-[80vh] max-h-[34rem] p-4 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-bold text-white text-xs tracking-wide">DevKit AI Diagnostics Engine</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg transition"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 text-xs py-3 overflow-y-auto space-y-3 my-1">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl max-w-[92%] space-y-2.5 break-words ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white ml-auto shadow-md'
                    : 'bg-slate-950 text-slate-200 border border-slate-800 shadow-inner'
                }`}
              >
                {m.image && (
                  <img src={m.image} alt="Attachment" className="rounded-lg max-h-36 object-cover w-full border border-slate-700" />
                )}
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
              </div>
            ))}
            {loading && (
              <div className="bg-slate-950 text-slate-400 p-3 rounded-xl border border-slate-800 max-w-[80%] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
                <span>Analyzing payload and rendering context...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {image && (
            <div className="relative mb-2 flex-shrink-0 flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
              <img src={image} alt="Preview" className="h-9 w-9 object-cover rounded-lg border border-blue-500" />
              <span className="text-[11px] text-slate-300 truncate flex-1 font-mono">{imageName || 'Attached Screenshot'}</span>
              <button
                type="button"
                onClick={() => { setImage(null); setImageName(''); }}
                className="bg-red-600 text-white rounded-full text-[10px] w-5 h-5 flex items-center justify-center font-bold hover:bg-red-500 transition"
              >
                ✕
              </button>
            </div>
          )}

          <form onSubmit={handleSend} className="flex items-center gap-2 flex-shrink-0 pt-2 border-t border-slate-800">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl text-xs transition"
              title="Attach screenshot"
            >
              📷
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI or attach screenshot..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
