import React from 'react';
import data from '../data/portfolioData';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Focus from '../components/Focus';
import ExperienceSection from '../components/ExperienceSection';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import BlogPreview from '../components/BlogPreview';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Background from '../components/effects/Background';

export default function Home() {
  return (
    <div className="min-h-screen bg-surface text-zinc-100 relative">
      <Background />
      <Header data={data} />
      <main>
        <Hero data={data} />
        <About data={data} />
        <Focus />
        <ExperienceSection experiences={data.experiences} />
        <Projects projects={data.projects} />
        <Skills skills={data.skills} />
        <BlogPreview />
        <Contact data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
