import React from 'react';
import { Code2, Boxes, Brain, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useInView from '../hooks/useInView';

const GROUPS = [
  { key: 'languages', title: 'Languages', icon: Code2, iconClass: 'text-accent-cyan', boxClass: 'bg-accent-cyan/10 border-accent-cyan/20' },
  { key: 'infra', title: 'Infrastructure', icon: Boxes, iconClass: 'text-accent-violet', boxClass: 'bg-accent-violet/10 border-accent-violet/20' },
  { key: 'ml', title: 'AI / ML', icon: Brain, iconClass: 'text-accent-emerald', boxClass: 'bg-accent-emerald/10 border-accent-emerald/20' },
  { key: 'tools', title: 'Observability & Data', icon: Wrench, iconClass: 'text-accent-amber', boxClass: 'bg-accent-amber/10 border-accent-amber/20' },
];

export default function Skills({ skills }) {
  const [ref, inView] = useInView();
  if (!skills) return null;

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="04 — Skills"
          title="Tech stack & expertise"
          subtitle="Production-grade tools across backend, infra, and applied machine learning."
        />

        <div ref={ref} className={`grid sm:grid-cols-2 gap-4 reveal ${inView ? 'visible' : ''}`}>
          {GROUPS.map(({ key, title, icon: Icon, iconClass, boxClass }, gi) => {
            const items = skills[key];
            if (!items?.length) return null;
            return (
              <div
                key={key}
                className="glass-hover rounded-2xl p-6 md:p-8"
                style={{ transitionDelay: `${gi * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl border ${boxClass}`}>
                    <Icon size={20} className={iconClass} />
                  </div>
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.06] text-gray-300 hover:border-white/20 hover:text-white transition-colors cursor-default"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
