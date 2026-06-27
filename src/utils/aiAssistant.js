import data, { knowledgeBase } from '../data/portfolioData';

export function matchAnswer(text) {
  const t = text.toLowerCase();
  if (t.includes('who is') || t.includes('intro') || t.includes('about')) {
    return `I'm Swarnim — Senior Software Engineer at CoinDCX, previously SRE at CRED and SDE intern at Groww. I build reliable distributed systems at scale and explore applied ML. ${data.headline.slice(0, 120)}...`;
  }
  if (t.includes('experience') || t.includes('work') || t.includes('career')) {
    return data.experiences.map(e => `${e.role} @ ${e.company} (${e.period})`).join('\n');
  }
  if (t.includes('project')) {
    return data.projects.map(p => `${p.title} — ${p.desc}`).join('\n');
  }
  if (t.includes('skill') || t.includes('tech') || t.includes('stack')) {
    return `Languages: ${data.skills.languages.join(', ')}\nInfra: ${data.skills.infra.join(', ')}\nML: ${data.skills.ml.join(', ')}\nTools: ${data.skills.tools.join(', ')}`;
  }
  if (t.includes('contact') || t.includes('email') || t.includes('reach')) {
    return `You can reach Swarnim at ${data.socials.email} or on LinkedIn: ${data.socials.linkedin}`;
  }
  if (t.includes('education') || t.includes('college') || t.includes('iiit')) {
    return data.education.map(e => `${e.degree} — ${e.school}`).join('\n');
  }
  if (t.includes('cert') || t.includes('deep learning') || t.includes('neural')) {
    return data.certifications.map(c => `${c.name} (${c.issuer}, ${c.date})`).join('\n');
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
  if (t.includes('experience') || t.includes('work') || t.includes('role') || t.includes('career')) return 'experience';
  if (t.includes('project')) return 'projects';
  if (t.includes('skill') || t.includes('tech') || t.includes('stack')) return 'skills';
  if (t.includes('contact') || t.includes('email') || t.includes('reach')) return 'contact';
  if (t.includes('about') || t.includes('intro') || t.includes('who')) return 'about';
  for (const item of knowledgeBase) {
    if (item.q.some(q => t.includes(q))) {
      if (item.a?.company?.toLowerCase().includes('ai')) return 'about';
      return 'experience';
    }
  }
  return null;
}
