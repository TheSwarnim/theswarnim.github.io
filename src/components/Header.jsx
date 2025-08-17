import React from 'react';

export default function Header({ data, goToExperience }) {
  return (
    <header className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center font-bold shadow flex-shrink-0">S</div>
        <div className="text-sm text-gray-700 font-medium truncate">{data.name}</div>
      </div>
      <nav className="flex items-center gap-2 sm:gap-4 backdrop-blur supports-[backdrop-filter]:bg-white/40 bg-white/60 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full border overflow-x-auto">
        <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-sm text-gray-600 hover:text-black whitespace-nowrap flex-shrink-0">LinkedIn</a>
        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-sm text-gray-600 hover:text-black whitespace-nowrap flex-shrink-0">GitHub</a>
        <button onClick={goToExperience} className="ml-2 sm:ml-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm whitespace-nowrap flex-shrink-0">Experience</button>
      </nav>
    </header>
  );
}
