import React from 'react';
import { MapPin, Mail, ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useInView from '../hooks/useInView';

export default function About({ data }) {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="01 — About"
          title="Engineer at the intersection of scale & intelligence"
          subtitle="From fintech infra to Web3 — I build systems people rely on."
        />

        <div ref={ref} className={`grid md:grid-cols-5 gap-8 md:gap-12 reveal ${inView ? 'visible' : ''}`}>
          <div className="md:col-span-3 space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              {data.headline}
            </p>
            <p className="text-gray-400 leading-relaxed">
              Currently at <span className="text-accent-cyan font-medium">CoinDCX</span>, India's leading crypto platform,
              building secure onboarding and Web3 infrastructure. Previously spent 2.5 years at{' '}
              <span className="text-white font-medium">CRED</span> as an SRE — owning observability,
              Kubernetes clusters, and Big Data pipelines at fintech scale.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I hold a B.Tech in Computer Science from{' '}
              <span className="text-white font-medium">IIIT Pune</span>, DeepLearning.AI certifications,
              and actively contribute to open-source AI projects including{' '}
              <span className="font-mono text-accent-violet text-sm">llama.cpp</span> and{' '}
              <span className="font-mono text-accent-violet text-sm">zerolang</span>.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href={`mailto:${data.socials.email}`} className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent-cyan transition-colors">
                <Mail size={15} /> {data.socials.email}
              </a>
              <span className="inline-flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={15} /> {data.location}
              </span>
              {data.socials.leetcode && (
                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-accent-amber transition-colors">
                  <ExternalLink size={15} /> LeetCode
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="glass-hover rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">Currently</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0052FF]/20 border border-[#0052FF]/30 flex items-center justify-center font-bold text-[#0052FF]">₿</div>
                <div>
                  <p className="font-semibold text-white">CoinDCX</p>
                  <p className="text-sm text-gray-400">SDE 2 · Senior Software Engineer</p>
                </div>
              </div>
            </div>

            <div className="glass-hover rounded-2xl p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">Open Source</h3>
              <div className="flex flex-wrap gap-2">
                {(data.githubActivity || []).map((repo, i) => (
                  <span key={i} className="chip font-mono text-[11px]">{repo.split('/')[1]}</span>
                ))}
              </div>
            </div>

            {data.awards?.[0] && (
              <div className="glass-hover rounded-2xl p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Award</h3>
                <p className="font-medium text-accent-amber text-sm">{data.awards[0].title}</p>
                <p className="text-xs text-gray-500 mt-1">{data.awards[0].desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
