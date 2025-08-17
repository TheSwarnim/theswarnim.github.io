import React, { useState } from 'react';

export default function ChatWidget({ chat, query, setQuery, handleAsk, typing }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-6 bottom-6 w-[380px] z-50">
      <button onClick={() => setOpen(o => !o)} className="mb-2 ml-auto flex items-center gap-2 px-3 py-2 rounded-full shadow bg-black text-white">
        {open ? 'Hide chat' : 'Open chat'}
      </button>
      {open && (
        <div className="p-4 rounded-2xl shadow-lg bg-white border">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Ask Swarnim — Assistant</div>
            <div className="text-xs text-gray-400">Simulated</div>
          </div>
          <div className="mt-3 max-h-44 overflow-auto text-sm space-y-2">
            {chat.map((c, i) => (
              <div key={i} className={c.from === 'bot' ? 'text-gray-700 bg-gray-50 p-2 rounded-lg' : 'text-white bg-blue-500 p-2 rounded-lg self-end'}>
                <pre className="whitespace-pre-wrap break-words text-sm m-0">{c.text}</pre>
              </div>
            ))}
            {typing && (
              <div className="bg-gray-50 p-2 rounded-lg inline-block">
                <div className="typing"><span></span><span></span><span></span></div>
              </div>
            )}
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            const q = e.currentTarget.ask.value.trim();
            if (!q) return;
            setQuery(q);
            handleAsk(q);
            e.currentTarget.reset();
          }} className="mt-3 flex gap-2">
            <input name="ask" placeholder="Ask about work, skills, AI..." className="flex-1 rounded-full px-4 py-2 border focus:outline-none text-sm" />
            <button type="submit" className="px-3 rounded-full bg-black text-white">Go</button>
          </form>
        </div>
      )}
    </div>
  );
}
