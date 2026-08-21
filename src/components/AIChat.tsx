'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat();

  const isLoading = status === 'streaming' || status === 'submitted';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-3 rounded-full shadow-lg transition-all flex items-center gap-2"
        >
          ✨ AI Assistant
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl w-80 sm:w-96 h-[480px] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
            <h3 className="font-semibold text-sm flex items-center gap-2">✨ DevKit AI</h3>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white text-xs px-2 py-1">✕</button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.length === 0 && (
              <p className="text-slate-500 text-center text-xs mt-10">Ask me anything about code formatting, JSON, or debugging!</p>
            )}
            {messages.map((m) => {
              const textContent = m.parts.map(p => (p.type === 'text' ? p.text : '')).join('');
              return (
                <div key={m.id} className={`p-3 rounded-lg max-w-[85%] ${m.role === 'user' ? 'bg-blue-600 text-white ml-auto' : 'bg-slate-800 text-slate-200 mr-auto border border-slate-700'}`}>
                  {textContent}
                </div>
              );
            })}
            {isLoading && <div className="bg-slate-800 text-slate-400 text-xs p-3 rounded-lg w-fit">Thinking...</div>}
          </div>
          <form onSubmit={handleSend} className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2">
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Ask DevKit AI..." 
              className="flex-1 bg-slate-900 border border-slate-800 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500" 
            />
            <button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-2 rounded-lg font-medium disabled:opacity-50">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}
