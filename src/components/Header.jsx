import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EASE } from './motion';

const NAV = [
  { id: 'about', label: 'About', home: true },
  { id: 'experience', label: 'Experience', home: true },
  { id: 'projects', label: 'Projects', home: true },
  { id: 'blog', label: 'Blog', href: '#/blog' },
  { id: 'contact', label: 'Contact', home: true },
];

function subscribeHash(listener) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

function getHash() {
  return window.location.hash || '#/';
}

export default function Header({ data }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hash = useSyncExternalStore(subscribeHash, getHash, () => '#/');
  const onHome = !hash.startsWith('#/blog');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function goHomeSection(id) {
    setMenuOpen(false);
    if (!onHome) {
      window.location.hash = '#/';
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function navigate(item) {
    setMenuOpen(false);
    if (item.href) {
      window.location.hash = item.href;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    goHomeSection(item.id);
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg shadow-black/30' : 'py-5 bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group cursor-pointer"
          aria-label="Home"
        >
          <div className="w-9 h-9 rounded-xl bg-white text-surface flex items-center justify-center font-display font-bold text-sm group-hover:scale-105 transition-transform">
            S
          </div>
          <span className="hidden sm:block font-display font-semibold text-white text-sm tracking-tight">
            Swarnim
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item)}
              className="px-4 py-2 text-sm text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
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
            className="p-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={data.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${data.socials.email}`}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-white text-surface text-sm font-semibold hover:bg-zinc-200 transition-colors"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2.5 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="md:hidden glass border-t border-white/[0.06] mt-3 mx-4 rounded-2xl p-4"
          >
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item)}
                className="block w-full text-left px-4 py-3 text-zinc-300 hover:text-white rounded-lg hover:bg-white/[0.05] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
