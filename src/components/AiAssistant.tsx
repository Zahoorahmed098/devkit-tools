'use client';
import React, { useState } from 'react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 transition-all border border-blue-400/30"
        >
          <span>💬</span> DevKit AI
        </button>
      )}

      {isOpen && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-[90vw] sm:w-80 h-96 p-4 shadow-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-sm">DevKit AI Assistant</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs px-2 py-1 bg-slate-800 rounded"
            >
              ✕ Close
            </button>
          </div>
          <div className="flex-1 text-xs text-slate-400 py-4 overflow-y-auto">
            Ask any questions regarding code debugging, JSON schemas, or tool usage.
          </div>
          <input
            type="text"
            placeholder="Type your question..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>
      )}
    </div>
  );
}
