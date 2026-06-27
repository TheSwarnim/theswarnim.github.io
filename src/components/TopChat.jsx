import React from 'react';

export default function TopChat({ query, setQuery, handleAsk, active, onAskIntent, outerRef }) {
  return (
    <div ref={outerRef} className="fixed inset-x-0 bottom-0 z-40">
      <div className="mx-auto max-w-3xl px-3 sm:px-4 pb-3 sm:pb-4">
        <div className="glass rounded-2xl shadow-2xl shadow-black/40 p-2.5 sm:p-3">
          <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs mb-2">
            <Chip label="About" active={active === 'about'} onClick={() => onAskIntent('about')} />
            <Chip label="Experience" active={active === 'experience'} onClick={() => onAskIntent('experience')} />
            <Chip label="Projects" active={active === 'projects'} onClick={() => onAskIntent('projects')} />
            <Chip label="Skills" active={active === 'skills'} onClick={() => onAskIntent('skills')} />
            <Chip label="Contact" active={active === 'contact'} onClick={() => onAskIntent('contact')} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (!query?.trim()) return; handleAsk(query); }} className="flex gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about experience, projects, skills..."
              className="flex-1 rounded-full px-3 sm:px-4 py-2 bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-cyan/40 text-sm"
            />
            <button type="submit" className="px-4 py-2 rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet text-surface text-sm font-semibold">
              Ask
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Chip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 sm:px-3 py-1.5 rounded-full transition-all text-xs ${
        active
          ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/30'
          : 'bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-gray-200 border border-transparent'
      }`}
    >
      {label}
    </button>
  );
}
