import React from 'react';

export default function QuickNav({ onJumpExp, onAsk, active, onChange }) {
  return (
    <div className="sticky top-3 z-30 container mx-auto px-6">
      <div className="flex gap-2 text-xs">
        <NavBtn label="About" active={active==='about'} onClick={() => { onChange('about'); onAsk('Who is Swarnim? Give a quick intro.'); }} />
        <NavBtn label="Experience" active={active==='experience'} onClick={() => { onChange('experience'); onJumpExp?.(); onAsk('Tell me about Swarnim\'s experience.'); }} />
        <NavBtn label="Projects" active={active==='projects'} onClick={() => { onChange('projects'); onAsk('Show me selected projects.'); }} />
        <NavBtn label="Skills" active={active==='skills'} onClick={() => { onChange('skills'); onAsk('What skills does Swarnim have?'); }} />
        <NavBtn label="Contact" active={active==='contact'} onClick={() => { onChange('contact'); onAsk('How can I contact Swarnim?'); }} />
      </div>
    </div>
  );
}

function NavBtn({ label, active, onClick }) {
  return (
    <button onClick={onClick} className={`px-3 py-2 rounded-full transition-all ${active ? 'bg-black text-white shadow-lg scale-[1.03]' : 'bg-gray-100 hover:bg-gray-200'}`}>
      {label}
    </button>
  );
}
