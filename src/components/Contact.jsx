import React from 'react';
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FadeIn } from './motion';

export default function Contact({ data }) {
  const s = data?.socials || {};

  const links = [
    { icon: Mail, label: s.email, href: `mailto:${s.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: s.linkedin },
    { icon: Github, label: 'GitHub', href: s.github },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="07 — Contact"
          title="Let's build something together"
          subtitle="Open to Senior Software Engineer, SRE, and AI/ML roles. Based in Bengaluru, open to hybrid & remote."
        />

        <FadeIn>
          <div className="surface rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/[0.03] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready when you are.
                </h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  Whether it&apos;s scaling infra, shipping product features, or exploring AI — I&apos;d love to
                  hear about what you&apos;re building.
                </p>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <MapPin size={14} /> {data.location}
                </div>
              </div>

              <div className="space-y-3">
                {links.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href?.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all group cursor-pointer"
                  >
                    <div className="p-2.5 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] transition-colors">
                      <Icon size={18} className="text-accent group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-zinc-300 group-hover:text-white transition-colors text-sm">
                      {label}
                    </span>
                    <Send size={14} className="ml-auto text-zinc-600 group-hover:text-accent transition-colors" />
                  </a>
                ))}

                <a
                  href={`mailto:${s.email}?subject=Hello%20Swarnim`}
                  className="flex items-center justify-center gap-2 w-full mt-4 px-6 py-4 rounded-xl bg-white text-surface font-semibold text-sm hover:bg-zinc-200 transition-colors"
                >
                  <Mail size={16} />
                  Send an Email
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
