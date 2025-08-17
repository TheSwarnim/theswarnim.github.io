import React from 'react';

export default function AISidebar({ data }) {
  return (
  <aside className="col-span-1" id="contact">
      <div className="p-6 rounded-2xl border shadow-sm">
        <h3 className="font-semibold text-lg">AI Research Focus</h3>
        <p className="mt-3 text-sm text-gray-600">Emphasis on GPU-accelerated research (CUDA), efficient model inference, and applied ML engineering. Completed coursework on neural networks and optimization, exploring quantization & distillation for production systems.</p>
        <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
          {data.certifications.map((c, i) => <li key={i} className="flex items-center gap-2"><span className="w-2 h-2 bg-green-400 rounded-full" />{c}</li>)}
        </ul>

        <div className="mt-6">
          <h4 className="text-sm font-medium">Key ML & Research Skills</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.skills.ml.map((s,i)=>(<span key={i} className="px-3 py-1 rounded-full text-sm border">{s}</span>))}
          </div>
        </div>
      </div>

      <div className="mt-6 p-6 rounded-2xl border shadow-sm">
        <h4 className="font-semibold">Contact</h4>
        <div className="mt-3 text-sm text-gray-600">Email: <a href={`mailto:${data.socials.email}`} className="text-blue-600">{data.socials.email}</a></div>
        <div className="mt-2 text-sm">Links: <a className="text-gray-700" href={data.socials.portfolio}>Portfolio</a> • <a className="text-gray-700" href={data.socials.github}>GitHub</a></div>
      </div>
    </aside>
  );
}
