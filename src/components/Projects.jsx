import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useInView from '../hooks/useInView';

const CATEGORY_COLORS = {
  Infrastructure: 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10',
  Observability: 'text-accent-violet border-accent-violet/30 bg-accent-violet/10',
  Web3: 'text-accent-amber border-accent-amber/30 bg-accent-amber/10',
  'AI/ML': 'text-accent-emerald border-accent-emerald/30 bg-accent-emerald/10',
  DevTools: 'text-gray-300 border-white/10 bg-white/[0.04]',
};

export default function Projects({ projects = [] }) {
  const [ref, inView] = useInView();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="03 — Projects"
          title="Selected work & side projects"
          subtitle="Production infra at scale, open-source contributions, and passion projects."
        />

        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`}>
          {/* Bento grid for featured */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
            {featured.map((p, i) => (
              <ProjectCard key={i} project={p} large={i === 0} />
            ))}
          </div>

          {rest.length > 0 && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rest.map((p, i) => (
                <ProjectCard key={i} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, large }) {
  const catClass = CATEGORY_COLORS[project.category] || CATEGORY_COLORS.DevTools;

  return (
    <a
      href={project.link || '#'}
      target={project.link?.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className={`glass-hover rounded-2xl p-6 flex flex-col group ${
        large ? 'md:col-span-2 lg:col-span-2 lg:row-span-1' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${catClass}`}>
          {project.featured && <Star size={10} className="fill-current" />}
          {project.category}
        </span>
        <ArrowUpRight size={18} className="text-gray-600 group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
      </div>

      <h3 className={`font-display font-bold text-white group-hover:text-accent-cyan transition-colors ${large ? 'text-2xl' : 'text-lg'}`}>
        {project.title}
      </h3>

      <p className={`mt-3 text-gray-400 leading-relaxed flex-1 ${large ? 'text-base' : 'text-sm'}`}>
        {project.desc}
      </p>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack?.map((s, i) => (
            <span key={i} className="chip text-[10px]">{s}</span>
          ))}
        </div>
        {project.metric && (
          <span className="text-xs font-mono text-accent-amber whitespace-nowrap">{project.metric}</span>
        )}
      </div>
    </a>
  );
}
