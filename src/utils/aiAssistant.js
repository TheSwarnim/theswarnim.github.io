import data, { knowledgeBase } from '../data/portfolioData';

export function matchAnswer(text) {
  const t = text.toLowerCase();
  // Quick intents
  if (t.includes('who is') || t.includes('intro')) {
    return `I'm Swarnim — a software engineer with experience across backend, infra and SRE, and an aspiring AI researcher. I focus on building reliable systems and I’m exploring model optimization and CUDA/C++ when relevant.`;
  }
  if (t.includes('experience')) {
    return data.experiences.map(e => `${e.role} @ ${e.company} (${e.period})`).join('\n');
  }
  if (t.includes('project')) {
    return data.projects.map(p => `${p.title} — ${p.desc}`).join('\n');
  }
  if (t.includes('skill')) {
    return `Languages: ${data.skills.languages.join(', ')}\nInfra: ${data.skills.infra.join(', ')}\nML: ${data.skills.ml.join(', ')}`;
  }
  if (t.includes('contact') || t.includes('email')) {
    return `You can reach Swarnim at ${data.socials.email} or on LinkedIn: ${data.socials.linkedin}`;
  }
  for (const item of knowledgeBase) {
    for (const kw of item.q) {
      if (t.includes(kw)) return item.a;
    }
  }
  return null;
}

export function extractIntent(text) {
  const t = (text || '').toLowerCase();
  if (t.includes('experience') || t.includes('work') || t.includes('role')) return 'experience';
  if (t.includes('project')) return 'projects';
  if (t.includes('skill') || t.includes('tech') || t.includes('stack')) return 'skills';
  if (t.includes('contact') || t.includes('email') || t.includes('reach')) return 'contact';
  if (t.includes('about') || t.includes('intro') || t.includes('who')) return 'about';
  // infer from keywords in knowledgeBase
  for (const item of knowledgeBase) {
    if (item.q.some(q => t.includes(q))) {
      if (item.a?.company?.toLowerCase().includes('ai')) return 'about';
      return 'experience';
    }
  }
  return null;
}
