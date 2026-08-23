'use client';
import React, { useState } from 'react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([
    { role: 'assistant', text: 'Hello! I am DevKit AI. Ask me anything about developer tools, JSON formatting, Base64, or code debugging.' }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const query = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');

    setTimeout(() => {
      let reply = "I'm ready to help! You can use the utilities listed on this page for instant client-side string processing.";
      const lower = query.toLowerCase();

      if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
        reply = "Hey there! How can I assist you with your project or code today?";
      } else if (lower.includes('uuid') || lower.includes('12')) {
        reply = "Tool #12 allows you to generate random UUID v4 strings locally using browser cryptographic APIs.";
      } else if (lower.includes('base64')) {
        reply = "Base64 encoding converts binary or textual data into ASCII strings for safe transmission over HTTP and CSS assets.";
      } else if (lower.includes('json')) {
        reply = "You can use the JSON Prettifier to parse, format, and validate raw JSON strings with detailed error lines.";
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 300);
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
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-[85vw] sm:w-80 h-96 p-3.5 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-xs">DevKit AI Assistant</span>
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
                className={`p-2 rounded-lg max-w-[88%] ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white ml-auto'
                    : 'bg-slate-950 text-slate-300 border border-slate-800'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-1.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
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
