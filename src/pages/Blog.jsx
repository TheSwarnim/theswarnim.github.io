import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock, List } from 'lucide-react';
import { motion } from 'motion/react';
import data from '../data/portfolioData';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Background from '../components/effects/Background';
import { FadeIn, Stagger, StaggerItem, EASE } from '../components/motion';
import { formatDate, getAllPosts, getNeighbors, getPost } from '../lib/blog';

export default function Blog({ slug }) {
  const posts = getAllPosts();
  const post = slug ? getPost(slug) : null;

  useEffect(() => {
    const title = post ? `${post.title} — ${data.name}` : `Blog — ${data.name}`;
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content =
      post?.description ||
      'Engineering notes on reliability, infrastructure, and shipping software at scale.';

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (post?.hero) {
      if (!ogImage) {
        ogImage = document.createElement('meta');
        ogImage.setAttribute('property', 'og:image');
        document.head.appendChild(ogImage);
      }
      ogImage.setAttribute('content', `https://theswarnim.github.io${post.hero}`);
    }

    return () => {
      document.title = `${data.name} — Software Engineer`;
    };
  }, [post]);

  return (
    <div className="min-h-screen bg-surface text-zinc-100 relative">
      <Background />
      <Header data={data} />
      <main className="pt-28 pb-24">
        {slug && !post ? (
          <div className="section-container max-w-xl">
            <FadeIn>
              <h1 className="font-display text-3xl font-bold text-white">Post not found</h1>
              <p className="mt-3 text-zinc-400">This page doesn&apos;t exist or was removed.</p>
              <a href="#/blog" className="inline-flex mt-8 text-sm text-accent hover:text-white transition-colors">
                ← Back to blog
              </a>
            </FadeIn>
          </div>
        ) : post ? (
          <PostView post={post} />
        ) : (
          <IndexView posts={posts} />
        )}
      </main>
      <Footer data={data} />
    </div>
  );
}

function IndexView({ posts }) {
  return (
    <div className="section-container">
      <FadeIn className="max-w-2xl mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">Blog</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Engineering notes
        </h1>
        <p className="mt-4 text-zinc-400 text-lg leading-relaxed">
          Reliability, infrastructure, and lessons from building software people depend on.
        </p>
      </FadeIn>

      {posts.length === 0 ? (
        <p className="text-zinc-500">New posts will show up here soon.</p>
      ) : (
        <Stagger className="space-y-4" stagger={0.1}>
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <a
                href={`#/blog/${p.slug}`}
                className="group block surface-hover rounded-2xl overflow-hidden"
              >
                <div className="grid sm:grid-cols-[220px_1fr] gap-0">
                  {p.hero ? (
                    <div className="relative h-40 sm:h-full min-h-[140px] bg-surface-raised overflow-hidden">
                      <img
                        src={p.hero}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ) : null}
                  <div className="p-6 sm:p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} /> {formatDate(p.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} /> {p.readingTime} min
                      </span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-accent transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-zinc-400 text-sm sm:text-base leading-relaxed line-clamp-2">
                      {p.description}
                    </p>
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
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}

function PostView({ post }) {
  const { prev, next } = getNeighbors(post.slug);
  const toc = post.toc || [];

  return (
    <article className="section-container max-w-3xl">
      <FadeIn>
        <a
          href="#/blog"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft size={16} /> All posts
        </a>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-5">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} /> {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} /> {post.readingTime} min read
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
          {post.title}
        </h1>
        {post.description && (
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed">{post.description}</p>
        )}
        {post.tags?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}
      </FadeIn>

      {post.hero && (
        <FadeIn delay={0.1} className="mt-10 rounded-2xl overflow-hidden border border-white/[0.06]">
          <img src={post.hero} alt="" className="w-full aspect-[1200/630] object-cover" />
        </FadeIn>
      )}

      {toc.length >= 3 && (
        <FadeIn delay={0.12} className="mt-10 surface rounded-2xl p-5 sm:p-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">
            <List size={14} /> On this page
          </p>
          <nav className="space-y-2">
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`block text-sm text-zinc-400 hover:text-accent transition-colors ${
                  item.level === 3 ? 'pl-4' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item.text}
              </a>
            ))}
          </nav>
        </FadeIn>
      )}

      <FadeIn delay={0.15}>
        <div className="prose-blog mt-12" dangerouslySetInnerHTML={{ __html: post.html }} />
      </FadeIn>

      {(prev || next) && (
        <motion.div
          className="mt-16 grid sm:grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {prev ? (
            <a href={`#/blog/${prev.slug}`} className="surface-hover rounded-2xl p-5 group">
              <p className="text-xs font-mono text-zinc-500 mb-2 inline-flex items-center gap-1">
                <ArrowLeft size={12} /> Older
              </p>
              <p className="font-display font-semibold text-white group-hover:text-accent transition-colors text-sm sm:text-base">
                {prev.title}
              </p>
            </a>
          ) : (
            <div />
          )}
          {next ? (
            <a
              href={`#/blog/${next.slug}`}
              className="surface-hover rounded-2xl p-5 group text-right sm:justify-self-end"
            >
              <p className="text-xs font-mono text-zinc-500 mb-2 inline-flex items-center gap-1 justify-end w-full">
                Newer <ArrowRight size={12} />
              </p>
              <p className="font-display font-semibold text-white group-hover:text-accent transition-colors text-sm sm:text-base">
                {next.title}
              </p>
            </a>
          ) : null}
        </motion.div>
      )}

      <div className="mt-10 pt-8 border-t border-white/[0.06]">
        <a href="#/blog" className="text-sm text-zinc-500 hover:text-white transition-colors">
          ← Back to blog
        </a>
      </div>
    </article>
  );
}
