import React from 'react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FadeIn, Stagger, StaggerItem } from './motion';
import { formatDate, getAllPosts } from '../lib/blog';

export default function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;

  return (
    <section id="blog" className="py-24 md:py-32">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            label="06 — Blog"
            title="Latest writing"
            subtitle="Notes on reliability, infrastructure, and shipping at scale."
            className="mb-0"
          />
          <FadeIn delay={0.1}>
            <a
              href="#/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-white transition-colors whitespace-nowrap"
            >
              View all <ArrowUpRight size={16} />
            </a>
          </FadeIn>
        </div>

        <Stagger className="grid md:grid-cols-2 gap-4" stagger={0.1}>
          {posts.map((p, i) => (
            <StaggerItem key={p.slug} className={i === 0 && posts.length > 1 ? 'md:col-span-2' : ''}>
              <a
                href={`#/blog/${p.slug}`}
                className={`group surface-hover rounded-2xl overflow-hidden flex ${
                  i === 0 && posts.length > 1 ? 'flex-col sm:flex-row' : 'flex-col'
                }`}
              >
                {p.hero && (
                  <div
                    className={`relative bg-surface-raised overflow-hidden ${
                      i === 0 && posts.length > 1
                        ? 'sm:w-[42%] aspect-[16/10] sm:aspect-auto sm:min-h-[220px]'
                        : 'aspect-[16/9]'
                    }`}
                  >
                    <img
                      src={p.hero}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={12} /> {formatDate(p.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={12} /> {p.readingTime} min
                    </span>
                  </div>
                  <h3
                    className={`font-display font-bold text-white group-hover:text-accent transition-colors ${
                      i === 0 && posts.length > 1 ? 'text-2xl md:text-3xl' : 'text-xl'
                    }`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed line-clamp-2">{p.description}</p>
                  {p.tags?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
