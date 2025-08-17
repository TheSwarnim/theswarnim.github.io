import React, { useState } from 'react';
import data from '../data/portfolioData';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import CustomCursor from '../components/effects/CustomCursor';
import TopChat from '../components/TopChat';

export default function Home() {
  const [query, setQuery] = useState('');
  // No pre-selected chip on Home. We'll highlight none until user clicks.
  const [active, setActive] = useState(null);

  const goToChat = () => { window.location.hash = '#/chat'; };

  // Open Chat directly on Experience section
  const goToExperience = () => {
    redirectWithPrompt('Show me your experience');
  };

  function redirectWithPrompt(q) {
    if (q?.trim()) sessionStorage.setItem('prefill', q.trim());
    goToChat();
  }

  function handleAsk(q) { redirectWithPrompt(q); }

  function onAskIntent(intent) {
    const prompts = {
      about: 'Tell me about yourself',
      experience: 'Show me your experience',
      projects: 'Show me your projects',
      skills: 'What skills do you have?',
      contact: 'How can I contact you?',
    };
    setActive(intent);
    redirectWithPrompt(prompts[intent] || intent);
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased pb-28">
      <CustomCursor />
      <Header data={data} goToExperience={goToExperience} />
      <Hero data={data} avatarStyle={{}} goToExperience={goToExperience} />
      <Footer />
      {/* Bottom chat CTA to jump into Chat page */}
      <TopChat query={query} setQuery={setQuery} handleAsk={handleAsk} active={active} onAskIntent={onAskIntent} />
    </div>
  );
}
