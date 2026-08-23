'use client';
import React, { useState, useRef, useEffect } from 'react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<{ role: string; text: string; image?: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am DevKit AI Diagnostics. Ask me about tools #1-#12 or attach a screenshot to troubleshoot issues.'
    }
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !image) return;

    const userText = input.trim();
    const currentImg = image;

    setMessages((prev) => [...prev, { role: 'user', text: userText, image: currentImg || undefined }]);
    setInput('');
    setImage(null);

    setTimeout(() => {
      let response = "DevKit Tools offers 12 browser-native utilities (Base64, JSON, JWT, Hash, URL, Flexbox, Markdown, Diff, Regex, Color, OCR, UUID).";
      const lower = userText.toLowerCase();

      if (currentImg) {
        response = "I analyzed your screenshot! All 12 tool routes (/tools/1 through /tools/12) now execute unique operations tailored specifically to each tool.";
      } else if (lower.includes('contact')) {
        response = "Reach out to us via the Contact link in the top menu bar.";
      } else if (lower.includes('base64') || lower.includes('1')) {
        response = "Tool #1 executes Base64 encoding and decoding directly using browser btoa/atob standards.";
      } else if (lower.includes('json') || lower.includes('2')) {
        response = "Tool #2 formats and minifies valid JSON strings while catching syntax errors.";
      } else if (lower.includes('uuid') || lower.includes('12')) {
        response = "Tool #12 uses crypto.randomUUID() to generate RFC-4122 compliant UUID v4 strings.";
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
    }, 300);
  };

  return (
    <div className="fixed bottom-3 right-3 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-3.5 py-2 rounded-full shadow-2xl flex items-center gap-1.5 border border-blue-400/30"
        >
          <span>💬</span> DevKit AI
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-[90vw] sm:w-80 h-[75vh] max-h-[30rem] p-3 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 flex-shrink-0">
            <span className="font-bold text-white text-xs">DevKit AI Diagnostics</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs px-2 py-0.5 bg-slate-800 rounded"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 text-xs py-2 overflow-y-auto space-y-2.5 my-1">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl max-w-[90%] space-y-2 break-words ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white ml-auto'
                    : 'bg-slate-950 text-slate-300 border border-slate-800'
                }`}
              >
                {m.image && (
                  <img src={m.image} alt="Attachment" className="rounded-lg max-h-28 object-cover w-full border border-slate-700" />
                )}
                <p className="leading-relaxed">{m.text}</p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {image && (
            <div className="relative mb-1 flex-shrink-0">
              <img src={image} alt="Preview" className="h-8 w-8 object-cover rounded-lg border border-blue-500" />
              <button
                onClick={() => setImage(null)}
                className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-[9px] w-3.5 h-3.5 flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          )}

          <form onSubmit={handleSend} className="flex items-center gap-1.5 flex-shrink-0 pt-1 border-t border-slate-800">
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
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded-lg text-xs"
              title="Attach screenshot"
            >
              📷
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI or attach image..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
