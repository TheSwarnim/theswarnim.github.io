import React, { useEffect, useState } from 'react';
import { Github, Linkedin, MessageCircle } from 'lucide-react';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ data, onOpenChat }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTo(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg shadow-black/20' : 'py-5 bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-3 group"
          aria-label="Go to top"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center font-display font-bold text-sm text-surface shadow-lg shadow-accent-cyan/20 group-hover:scale-105 transition-transform">
            S
          </div>
          <span className="hidden sm:block font-display font-semibold text-white text-sm tracking-tight">
            Swarnim
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={data.socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={data.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <button
            onClick={onOpenChat}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-accent-cyan/20 to-accent-violet/20 border border-accent-cyan/30 text-accent-cyan text-sm font-medium hover:from-accent-cyan/30 hover:to-accent-violet/30 transition-all"
          >
            <MessageCircle size={16} />
            Ask AI
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2.5 rounded-lg text-gray-400 hover:text-white"
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-white/[0.06] mt-3 mx-4 rounded-2xl p-4 animate-fade-in-up">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white rounded-lg hover:bg-white/[0.05]"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onOpenChat(); }}
            className="w-full mt-2 px-4 py-3 rounded-xl bg-accent-cyan/10 text-accent-cyan text-sm font-medium"
          >
            Ask AI Assistant
          </button>
        </div>
      )}
    </header>
  );
}
