import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    function move(e) {
      setPos({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('mousemove', move);
    const id = setInterval(() => {
      setTrail((t) => ({ x: t.x + (pos.x - t.x) * 0.12, y: t.y + (pos.y - t.y) * 0.12 }));
    }, 16);
    return () => { window.removeEventListener('mousemove', move); clearInterval(id); };
  }, [pos.x, pos.y]);

  useEffect(() => {
    function onOver(e) {
      if (e.target.closest('button, a, input, textarea')) setHovering(true);
    }
    function onOut(e) {
      if (e.target.closest('button, a, input, textarea')) setHovering(false);
    }
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mouseout', onOut);
    return () => { window.removeEventListener('mouseover', onOver); window.removeEventListener('mouseout', onOut); };
  }, []);

  const isSmall = typeof window !== 'undefined' && window.innerWidth < 1024;
  if (isSmall) return null;

  return (
    <div
      style={{
        left: trail.x,
        top: trail.y,
        transform: `translate(-50%, -50%) scale(${hovering ? 1.4 : 1})`,
      }}
      className="pointer-events-none fixed z-[59] w-8 h-8 rounded-full bg-accent-cyan/20 blur-md transition-transform duration-200"
    />
  );
}
