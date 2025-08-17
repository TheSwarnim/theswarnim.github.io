import React from 'react';

export default function TopChat({ query, setQuery, handleAsk, active, onAskIntent, outerRef }) {
  return (
  <div ref={outerRef} className="fixed inset-x-0 bottom-0 z-40">
      <div className="mx-auto max-w-3xl px-3 sm:px-4 pb-3 sm:pb-4">
        <div className="backdrop-blur supports-[backdrop-filter]:bg-white/80 bg-white border rounded-2xl shadow p-2.5 sm:p-3">
          <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs mb-2">
            <Chip label="About" active={active==='about'} onClick={() => onAskIntent('about')} />
            <Chip label="Experience" active={active==='experience'} onClick={() => onAskIntent('experience')} />
            <Chip label="Projects" active={active==='projects'} onClick={() => onAskIntent('projects')} />
            <Chip label="Skills" active={active==='skills'} onClick={() => onAskIntent('skills')} />
            <Chip label="Contact" active={active==='contact'} onClick={() => onAskIntent('contact')} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (!query?.trim()) return; handleAsk(query); }} className="flex gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask about experience, projects, skills..." className="flex-1 rounded-full px-3 sm:px-4 py-2 border focus:outline-none text-sm" />
            <button type="submit" className="px-4 py-2 rounded-full bg-black text-white text-sm">Ask</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} className={`px-2.5 sm:px-3 py-1.5 rounded-full transition-all ${active ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>{label}</button>
  );
}
