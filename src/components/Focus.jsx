import React from 'react';
import { Layers, Brain, Radio, Shield } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Stagger, StaggerItem } from './motion';

const FOCUS = [
  {
    icon: Layers,
    title: 'Distributed systems',
    body: 'APIs, microservices, and infra that stay reliable under real traffic — not just happy-path demos.',
  },
  {
    icon: Radio,
    title: 'Observability',
    body: 'Metrics, alerts, and platforms that cut noise and give engineers a signal they can act on.',
  },
  {
    icon: Brain,
    title: 'Applied ML',
    body: 'Inference systems, agent workflows, and tooling where models meet production constraints.',
  },
  {
    icon: Shield,
    title: 'Secure platforms',
    body: 'Onboarding, identity, and Web3 surfaces where correctness and trust are non-negotiable.',
  },
];

export default function Focus() {
  return (
    <section id="focus" className="py-24 md:py-32 border-y border-white/[0.04]">
      <div className="section-container">
        <SectionHeading
          label="02 — Focus"
          title="What I care about building"
          subtitle="Four lanes that show up across every role and side project."
        />

        <Stagger className="grid sm:grid-cols-2 gap-4 md:gap-5" stagger={0.09}>
          {FOCUS.map(({ icon: Icon, title, body }) => (
            <StaggerItem key={title}>
              <div className="surface-hover rounded-2xl p-6 md:p-8 h-full">
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center mb-5">
                  <Icon size={18} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">{title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
