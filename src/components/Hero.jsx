import React, { useState } from 'react';

export default function Hero({ data, avatarStyle, goToExperience, query, setQuery, handleAsk }) {
  const [imgOk, setImgOk] = useState(true);
  return (
  <main id="about" className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col items-center text-center">
      <div className="w-full">
  <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-500">AI Researcher</p>
  <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-black to-gray-500 leading-tight">Software Developer & Problem Solver</h1>

        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-4 sm:gap-6">
          <div className="relative w-28 h-28 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-2xl bg-white flex items-center justify-center" style={avatarStyle}>
            <img src="https://avatars.githubusercontent.com/u/583231?v=4" alt={data.name || 'avatar'} className="w-full h-full object-cover opacity-90" />
          </div>
          <div className="text-left">
            <button onClick={goToExperience} className="px-4 sm:px-5 py-2.5 sm:py-3 bg-black text-white rounded-lg font-medium shadow">View Experience</button>
            <a className="ml-2 sm:ml-3 px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg text-sm text-gray-700" href={`mailto:${data.socials.email}`}>Contact</a>
          </div>
        </div>

  <div className="mt-5 sm:mt-6 text-xs sm:text-sm text-gray-500">Try quick prompts: "Experience", "Projects", "Skills"</div>
      </div>
    </main>
  );
}
