import React from 'react';
import { MapPin, Mail, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FadeIn, Stagger, StaggerItem } from './motion';

export default function About({ data }) {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="01 — About"
          title="Engineer at the intersection of scale & intelligence"
          subtitle="From fintech infra to Web3 — I build systems people rely on."
        />

        <div className="grid md:grid-cols-5 gap-10 md:gap-14">
          <FadeIn className="md:col-span-3 space-y-6">
            <p className="text-zinc-300 text-lg leading-relaxed">{data.headline}</p>
            <p className="text-zinc-400 leading-relaxed">
              Currently at <span className="text-white font-medium">CoinDCX</span>, India&apos;s leading crypto
              platform, building secure onboarding and Web3 infrastructure. Previously spent 2.5 years at{' '}
              <span className="text-white font-medium">CRED</span> as an SRE — owning observability,
              Kubernetes clusters, and Big Data pipelines at fintech scale.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              I hold a B.Tech in Computer Science from{' '}
              <span className="text-white font-medium">IIIT Pune</span>, DeepLearning.AI certifications, and
              contribute to open-source AI including{' '}
              <span className="font-mono text-accent text-sm">llama.cpp</span> and{' '}
              <span className="font-mono text-accent text-sm">zerolang</span>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={`mailto:${data.socials.email}`}
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-accent transition-colors"
              >
                <Mail size={15} /> {data.socials.email}
              </a>
              <span className="inline-flex items-center gap-2 text-sm text-zinc-400">
                <MapPin size={15} /> {data.location}
              </span>
              {data.socials.leetcode && (
                <a
                  href={data.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  <ExternalLink size={15} /> LeetCode
                </a>
              )}
            </div>
          </FadeIn>

          <Stagger className="md:col-span-2 space-y-4" delay={0.1}>
            <StaggerItem>
              <div className="surface-hover rounded-2xl p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">Currently</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0052FF]/20 border border-[#0052FF]/30 flex items-center justify-center font-bold text-[#5B8AFF]">
                    ₿
                  </div>
                  <div>
                    <p className="font-semibold text-white">CoinDCX</p>
                    <p className="text-sm text-zinc-400">SDE 2 · Senior Software Engineer</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="surface-hover rounded-2xl p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">Open Source</h3>
                <div className="flex flex-wrap gap-2">
                  {(data.githubActivity || []).map((repo) => (
                    <span key={repo} className="chip font-mono text-[11px]">
                      {repo.split('/')[1]}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
            {data.education?.[0] && (
              <StaggerItem>
                <div className="surface-hover rounded-2xl p-6">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">Education</h3>
                  <p className="font-medium text-white text-sm">{data.education[0].school}</p>
                  <p className="text-xs text-zinc-500 mt-1">
                    {data.education[0].degree} · {data.education[0].period}
                  </p>
                </div>
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
