import React from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingChat({ onOpenChat }) {
  return (
    <button
      onClick={onOpenChat}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet text-surface font-semibold text-sm shadow-xl shadow-accent-cyan/30 hover:scale-105 active:scale-95 transition-transform"
      aria-label="Open AI assistant"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">Ask AI</span>
    </button>
  );
}

export function FloatingChatBar({ query, setQuery, handleAsk, onClose }) {
  return (
    <div className="fixed bottom-6 inset-x-4 sm:inset-x-auto sm:right-6 sm:left-auto z-40 sm:w-96 animate-fade-in-up">
      <div className="glass rounded-2xl p-4 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-widest">AI Assistant</span>
          <button onClick={onClose} className="p-1 text-gray-500 hover:text-white" aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); handleAsk(query); }} className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about experience, projects..."
            className="flex-1 rounded-xl px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-cyan/40"
          />
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-accent-cyan text-surface text-sm font-semibold hover:bg-accent-cyan/90 transition-colors">
            Ask
          </button>
        </form>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {['Experience', 'Projects', 'Skills', 'CRED work'].map((chip) => (
            <button
              key={chip}
              onClick={() => handleAsk(`Tell me about ${chip.toLowerCase()}`)}
              className="chip hover:border-accent-cyan/30 hover:text-accent-cyan transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
