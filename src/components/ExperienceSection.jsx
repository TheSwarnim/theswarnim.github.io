import React from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Stagger, StaggerItem } from './motion';

export default function ExperienceSection({ experiences = [] }) {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="03 — Experience"
          title="Where I've built & shipped"
          subtitle="4 years across India's top fintech and crypto companies — from intern to senior engineer."
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[21px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent" />

          <Stagger className="space-y-6" stagger={0.1}>
            {experiences.map((exp) => (
              <StaggerItem key={`${exp.company}-${exp.role}-${exp.period}`}>
                <article className="relative pl-14">
                  <div
                    className="absolute left-3 top-7 w-[10px] h-[10px] rounded-full ring-4 ring-surface"
                    style={{ backgroundColor: exp.color, boxShadow: `0 0 12px ${exp.color}66` }}
                  />

                  <div className="surface-hover rounded-2xl p-6 md:p-8 group">
                    <div className="flex items-start gap-3 mb-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
                        style={{
                          backgroundColor: `${exp.color}20`,
                          border: `1px solid ${exp.color}40`,
                          color: exp.color,
                        }}
                      >
                        {exp.logo}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-accent transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-zinc-400 flex items-center gap-1.5 mt-0.5">
                          <Briefcase size={13} /> {exp.company}
                          {exp.type && <span className="text-zinc-600">· {exp.type}</span>}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-5">
                      <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} /> {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {exp.bullets.map((b) => (
                        <li key={b.slice(0, 48)} className="flex gap-3 text-sm text-zinc-300 leading-relaxed">
                          <span className="text-accent mt-1.5 flex-shrink-0">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.skills && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.skills.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
