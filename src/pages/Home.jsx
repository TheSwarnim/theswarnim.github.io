import React, { useState } from 'react';
import data from '../data/portfolioData';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import ExperienceSection from '../components/ExperienceSection';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Background from '../components/effects/Background';
import CustomCursor from '../components/effects/CustomCursor';
import FloatingChat, { FloatingChatBar } from '../components/FloatingChat';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [query, setQuery] = useState('');

  function openChat() {
    window.location.hash = '#/chat';
  }

  function handleQuickAsk(q) {
    if (q?.trim()) sessionStorage.setItem('prefill', q.trim());
    openChat();
  }

  return (
    <div className="min-h-screen bg-surface text-gray-100 relative">
      <Background />
      <CustomCursor />
      <Header data={data} onOpenChat={openChat} />

      <main>
        <Hero data={data} />
        <About data={data} />
        <ExperienceSection experiences={data.experiences} />
        <Projects projects={data.projects} />
        <Skills skills={data.skills} />
        <Education data={data} />
        <Contact data={data} />
      </main>

      <Footer data={data} />

      {chatOpen ? (
        <FloatingChatBar
          query={query}
          setQuery={setQuery}
          handleAsk={handleQuickAsk}
          onClose={() => setChatOpen(false)}
        />
      ) : (
        <FloatingChat onOpenChat={() => setChatOpen(true)} />
      )}
    </div>
  );
}
