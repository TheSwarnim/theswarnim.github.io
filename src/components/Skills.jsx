import React from 'react';
import { Code2, Boxes, Brain } from 'lucide-react';

export default function Skills({ skills }) {
  if (!skills) return null;
  return (
    <section id="skills">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkillCard title="Languages" items={skills.languages} />
        <SkillCard title="Infrastructure" items={skills.infra} />
        <SkillCard title="ML & Research" items={skills.ml} />
      </div>
    </section>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="p-6 rounded-2xl border bg-white">
      <h3 className="font-medium inline-flex items-center gap-2">
        {title.includes('Language') && <Code2 size={18} className="text-gray-600"/>}
        {title.includes('Infra') && <Boxes size={18} className="text-gray-600"/>}
        {title.includes('ML') && <Brain size={18} className="text-gray-600"/>}
        {title}
      </h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((s, i) => (
          <span key={i} className="px-3 py-1 rounded-full border text-sm">{s}</span>
        ))}
      </div>
    </div>
  );
}
