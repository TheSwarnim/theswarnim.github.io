import React from 'react';
import { FadeIn } from './motion';

export default function SectionHeading({ label, title, subtitle, className = 'mb-12 md:mb-16' }) {
  return (
    <FadeIn className={className}>
      {label && (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">{label}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-zinc-400 text-lg max-w-2xl">{subtitle}</p>}
    </FadeIn>
  );
}
