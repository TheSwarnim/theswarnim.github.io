import React from 'react';

export default function Projects({ projects = [] }) {
  if (!projects.length) return null;
  return (
    <section id="projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <a key={i} href={p.link || '#'} target="_blank" rel="noreferrer" className="group p-6 rounded-2xl border bg-white hover:shadow-lg transition-shadow flex flex-col">
            <div className="flex-1">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
            </div>
            <div className="mt-4 text-xs text-gray-500">{p.stack?.join(' • ')}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
