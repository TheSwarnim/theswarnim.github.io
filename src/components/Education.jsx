import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useInView from '../hooks/useInView';

export default function Education({ data }) {
  const [ref, inView] = useInView();

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="05 — Education & Certs"
          title="Learning never stops"
        />

        <div ref={ref} className={`grid md:grid-cols-2 gap-6 reveal ${inView ? 'visible' : ''}`}>
          <div className="glass-hover rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap size={20} className="text-accent-cyan" />
              <h3 className="font-display font-semibold text-white">Education</h3>
            </div>
            <div className="space-y-5">
              {(data.education || []).map((edu, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-xs text-accent-cyan flex-shrink-0">
                    {edu.logo}
                  </div>
                  <div>
                    <p className="font-medium text-white">{edu.school}</p>
                    <p className="text-sm text-gray-400">{edu.degree}</p>
                    {edu.period && <p className="text-xs font-mono text-gray-600 mt-1">{edu.period}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass-hover rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award size={20} className="text-accent-amber" />
                <h3 className="font-display font-semibold text-white">Certifications</h3>
              </div>
              <div className="space-y-4">
                {(data.certifications || []).map((cert, i) => (
                  <div key={i} className="border-l-2 border-accent-violet/40 pl-4">
                    <p className="font-medium text-white text-sm">{cert.name}</p>
                    <p className="text-xs text-gray-500">{cert.issuer} · {cert.date}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cert.skills?.map((s, j) => (
                        <span key={j} className="chip text-[10px]">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {data.awards?.[0] && (
              <div className="glass-hover rounded-2xl p-6 border border-accent-amber/20">
                <p className="font-mono text-xs text-accent-amber uppercase tracking-widest mb-2">Hackathon</p>
                <p className="font-display font-semibold text-white">{data.awards[0].title}</p>
                <p className="text-sm text-gray-400 mt-1">{data.awards[0].desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
