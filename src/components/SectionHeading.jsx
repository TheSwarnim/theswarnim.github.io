import React from 'react';
import useInView from '../hooks/useInView';

export default function SectionHeading({ label, title, subtitle }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`mb-12 md:mb-16 reveal ${inView ? 'visible' : ''}`}>
      {label && (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan mb-3">{label}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-400 text-lg max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
