import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from './motion';

export default function Hero({ data }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Full-bleed atmospheric plane */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c12] via-surface to-[#0a1018]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(37,99,235,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_60%,rgba(255,255,255,0.04),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          }}
        />
      </div>

      <div className="section-container w-full relative">
        <motion.div
          className="max-w-3xl"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {data.openToWork && (
            <motion.div variants={item} className="mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-xs font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open to opportunities
              </span>
            </motion.div>
          )}

          <motion.p variants={item} className="font-mono text-sm text-zinc-500 mb-5 tracking-wide">
            {data.title} · CoinDCX
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[0.92] tracking-tight text-white"
          >
            {data.name.split(' ')[0]}
            <br />
            <span className="text-zinc-500">{data.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed"
          >
            {data.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-surface font-semibold text-sm hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              View work
              <ArrowUpRight size={16} />
            </a>
            <a
              href="#/blog"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-sm font-medium text-zinc-200 hover:bg-white/[0.05] transition-colors"
            >
              Read blog
            </a>
            <a
              href={`mailto:${data.socials.email}`}
              className="p-3.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href={data.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={data.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Below-fold stats — not competing with hero */}
        <motion.div
          className="mt-20 md:mt-28 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.04]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.55, ease: EASE }}
        >
          {data.stats.map((s) => (
            <div key={s.label} className="bg-surface/80 px-5 py-6 text-center sm:text-left">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">{s.value}</div>
              <div className="mt-1 text-[11px] text-zinc-500 font-mono uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-zinc-600"
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
}
