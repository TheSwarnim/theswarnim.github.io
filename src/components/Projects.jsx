import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Stagger, StaggerItem } from './motion';

const CATEGORY_COLORS = {
  Infrastructure: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  Observability: 'text-indigo-300 border-indigo-400/30 bg-indigo-400/10',
  Web3: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  'AI/ML': 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  DevTools: 'text-zinc-300 border-white/10 bg-white/[0.04]',
};

export default function Projects({ projects = [] }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          label="04 — Projects"
          title="Selected work & side projects"
          subtitle="Production infra at scale, open-source contributions, and passion projects."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.08}>
          {featured.map((p, i) => (
            <StaggerItem key={p.title} className={i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}>
              <ProjectCard project={p} large={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>

        {rest.length > 0 && (
          <Stagger className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4" delay={0.15} stagger={0.08}>
            {rest.map((p) => (
              <StaggerItem key={p.title}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, large }) {
  const catClass = CATEGORY_COLORS[project.category] || CATEGORY_COLORS.DevTools;
  const external = project.link?.startsWith('http');

  return (
    <a
      href={project.link || '#'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="surface-hover rounded-2xl p-6 flex flex-col group h-full cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${catClass}`}>
          {project.featured && <Star size={10} className="fill-current" />}
          {project.category}
        </span>
        <ArrowUpRight
          size={18}
          className="text-zinc-600 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
        />
      </div>

      <h3
        className={`font-display font-bold text-white group-hover:text-accent transition-colors ${
          large ? 'text-2xl' : 'text-lg'
        }`}
      >
        {project.title}
      </h3>

      <p className={`mt-3 text-zinc-400 leading-relaxed flex-1 ${large ? 'text-base' : 'text-sm'}`}>
        {project.desc}
      </p>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack?.map((s) => (
            <span key={s} className="chip text-[10px]">
              {s}
            </span>
          ))}
        </div>
        {project.metric && (
          <span className="text-xs font-mono text-amber-300/90 whitespace-nowrap">{project.metric}</span>
        )}
      </div>
    </a>
  );
}
