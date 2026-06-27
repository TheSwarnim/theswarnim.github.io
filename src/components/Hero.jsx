import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import useInView from '../hooks/useInView';

export default function Hero({ data }) {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center pt-24 pb-16">
      <div className="section-container w-full">
        <div className={`max-w-4xl reveal ${inView ? 'visible' : ''}`}>
          {data.openToWork && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono text-accent-emerald mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-emerald" />
              </span>
              Open to opportunities
            </div>
          )}

          <p className="font-mono text-sm text-accent-cyan mb-4 tracking-wide">
            {data.title} @ CoinDCX
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            <span className="text-white">{data.name.split(' ')[0]}</span>
            <br />
            <span className="gradient-text">{data.name.split(' ').slice(1).join(' ')}</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
            {data.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-surface font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg shadow-white/10"
            >
              <Sparkles size={16} />
              View My Work
            </a>
            <a
              href={`mailto:${data.socials.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-hover text-sm font-medium text-gray-200"
            >
              <Mail size={16} />
              Get in Touch
            </a>
            <a
              href={data.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl glass-hover text-gray-400 hover:text-white"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={data.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl glass-hover text-gray-400 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Avatar + stats */}
        <div className={`mt-16 md:mt-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16 reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '150ms' }}>
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-cyan/30 to-accent-violet/30 blur-2xl animate-pulse-glow" />
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-float">
              <img
                src={data.avatar}
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 w-full max-w-xl lg:max-w-none">
            {data.stats.map((s, i) => (
              <div key={i} className="glass-hover rounded-2xl p-5 text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-white">{s.value}</div>
                <div className="mt-1 text-xs text-gray-500 font-mono uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}
