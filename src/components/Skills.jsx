import React from 'react';
import { Code2, Boxes, Brain, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Stagger, StaggerItem } from './motion';

const GROUPS = [
  { key: 'languages', title: 'Languages', icon: Code2 },
  { key: 'infra', title: 'Infrastructure', icon: Boxes },
  { key: 'ml', title: 'AI / ML', icon: Brain },
  { key: 'tools', title: 'Observability & Data', icon: Wrench },
];

export default function Skills({ skills }) {
  if (!skills) return null;

  return (
    <section id="skills" className="py-24 md:py-32 border-y border-white/[0.04]">
      <div className="section-container">
        <SectionHeading
          label="05 — Skills"
          title="Tech stack & expertise"
          subtitle="Production-grade tools across backend, infra, and applied machine learning."
        />

        <Stagger className="grid sm:grid-cols-2 gap-4" stagger={0.09}>
          {GROUPS.map(({ key, title, icon: Icon }) => {
            const items = skills[key];
            if (!items?.length) return null;
            return (
              <StaggerItem key={key}>
                <div className="surface-hover rounded-2xl p-6 md:p-8 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03]">
                      <Icon size={20} className="text-accent" />
                    </div>
                    <h3 className="font-display font-semibold text-white">{title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.06] text-zinc-300 hover:border-white/20 hover:text-white transition-colors cursor-default"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
