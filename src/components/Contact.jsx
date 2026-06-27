import React from 'react';
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useInView from '../hooks/useInView';

export default function Contact({ data }) {
  const [ref, inView] = useInView();
  const s = data?.socials || {};

  const links = [
    { icon: Mail, label: s.email, href: `mailto:${s.email}`, iconClass: 'text-accent-cyan' },
    { icon: Linkedin, label: 'LinkedIn', href: s.linkedin, iconClass: 'text-accent-violet' },
    { icon: Github, label: 'GitHub', href: s.github, iconClass: 'text-gray-300' },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="06 — Contact"
          title="Let's build something together"
          subtitle="Open to Senior Software Engineer, SRE, and AI/ML roles. Based in Bengaluru, open to hybrid & remote."
        />

        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-violet/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready when you are.
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Whether it's scaling infra, shipping product features, or exploring AI —
                  I'd love to hear about what you're building.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={14} /> {data.location}
                </div>
              </div>

              <div className="space-y-3">
                {links.map(({ icon: Icon, label, href, iconClass }, i) => (
                  <a
                    key={i}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] transition-colors">
                      <Icon size={18} className={`${iconClass} group-hover:scale-110 transition-transform`} />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors text-sm">{label}</span>
                    <Send size={14} className="ml-auto text-gray-600 group-hover:text-accent-cyan transition-colors" />
                  </a>
                ))}

                <a
                  href={`mailto:${s.email}?subject=Hello%20Swarnim`}
                  className="flex items-center justify-center gap-2 w-full mt-4 px-6 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet text-surface font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-accent-cyan/20"
                >
                  <Mail size={16} />
                  Send an Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
