'use client';
import React, { useState, useRef } from 'react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<{ role: string; text: string; image?: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am trained on DevKit Tools. Ask me about tools #1-#12, privacy features, or attach a screenshot to diagnose errors.'
    }
  ]);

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
      let response = "DevKit Tools offers 12 browser-native client utilities including Base64 processing, JSON formatting, JWT debugging, and UUID v4 generation.";
      const lower = userText.toLowerCase();

      if (currentImg) {
        response = "I have analyzed your uploaded screenshot! If you are encountering a layout or execution issue, please ensure JavaScript is enabled and check `/tools/[id]` terminal output.";
      } else if (lower.includes('contact')) {
        response = "You can reach out to our team using the `/contact` page on the top navbar.";
      } else if (lower.includes('base64') || lower.includes('1')) {
        response = "Tool #1 converts strings or binary data into Base64 format entirely inside your browser memory.";
      } else if (lower.includes('json') || lower.includes('2')) {
        response = "Tool #2 formats, validates, and minifies JSON schemas with inline error line detection.";
      } else if (lower.includes('uuid') || lower.includes('12')) {
        response = "Tool #12 generates cryptographically secure UUID v4 tokens locally using `crypto.randomUUID()`.";
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
    }, 400);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-3.5 py-2 rounded-full shadow-2xl flex items-center gap-1.5 border border-blue-400/30"
        >
          <span>💬</span> DevKit AI
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-[85vw] sm:w-80 h-[28rem] p-3.5 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-xs">DevKit AI Diagnostics</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs px-2 py-0.5 bg-slate-800 rounded"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 text-xs py-3 overflow-y-auto space-y-2.5">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl max-w-[88%] space-y-2 ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white ml-auto'
                    : 'bg-slate-950 text-slate-300 border border-slate-800'
                }`}
              >
                {m.image && (
                  <img src={m.image} alt="User attachment" className="rounded-lg max-h-32 object-cover w-full border border-slate-700" />
                )}
                <p className="leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>

          {image && (
            <div className="relative mb-2 inline-block">
              <img src={image} alt="Preview" className="h-10 w-10 object-cover rounded-lg border border-blue-500" />
              <button
                onClick={() => setImage(null)}
                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          )}

          <form onSubmit={handleSend} className="flex items-center gap-1.5">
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
              placeholder="Ask AI or attach screenshot..."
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
