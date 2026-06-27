import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent-cyan/[0.07] blur-[120px] animate-aurora" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent-violet/[0.06] blur-[100px] animate-aurora" style={{ animationDelay: '-4s' }} />
      <div className="absolute top-[40%] left-[50%] w-[30vw] h-[30vw] rounded-full bg-accent-amber/[0.04] blur-[80px] animate-pulse-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-surface" />
    </div>
  );
}
