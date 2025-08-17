import React from 'react';
import { Mail, Github, Linkedin, Globe } from 'lucide-react';

export default function Contact({ data }) {
  const s = data?.socials || {};
  return (
    <section>
      <div className="flex flex-col gap-3 text-gray-700">
        {s.email && (
          <a href={`mailto:${s.email}`} className="inline-flex items-center gap-2 hover:text-black"><Mail size={18}/> {s.email}</a>
        )}
        {s.linkedin && (
          <a href={s.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black"><Linkedin size={18}/> LinkedIn</a>
        )}
        {s.github && (
          <a href={s.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black"><Github size={18}/> GitHub</a>
        )}
        {s.website && (
          <a href={s.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black"><Globe size={18}/> Website</a>
        )}
      </div>
    </section>
  );
}
