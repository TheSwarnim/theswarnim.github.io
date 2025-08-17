import React from 'react';

export default function ExperienceSection({ experiences, expRef }) {
  return (
    <div ref={expRef}>
      <div className="space-y-4">
        {experiences.map((exp, idx) => (
          <article key={idx} className="p-6 rounded-2xl border hover:shadow-lg transition-shadow bg-white">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{exp.role}</h3>
                <div className="text-sm text-gray-500">{exp.company} — {exp.location}</div>
              </div>
              <div className="text-sm text-gray-400">{exp.period}</div>
            </div>
            <ul className="mt-4 text-sm text-gray-700 list-disc list-inside space-y-1">
              {exp.bullets.map((b,i)=>(<li key={i}>{b}</li>))}
            </ul>
          </article>
        ))}

  {/* AI Research card */}
        {/* <article className="p-6 rounded-2xl border bg-gradient-to-r from-white to-gray-50">
          <h3 className="text-lg font-semibold">AI Research & Projects</h3>
          <div className="mt-3 text-sm text-gray-700">Highlights: CUDA-accelerated experiments, model prototyping & inference optimization, applied research around model compression and performance tuning for production.</div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <span className="px-3 py-1 text-sm rounded-full border">Model distillation</span>
            <span className="px-3 py-1 text-sm rounded-full border">Quantization</span>
            <span className="px-3 py-1 text-sm rounded-full border">Cuda Kernels</span>
            <span className="px-3 py-1 text-sm rounded-full border">Inference optimization</span>
          </div>
        </article> */}
      </div>
    </div>
  );
}
