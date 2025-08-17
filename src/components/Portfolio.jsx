import React, { useEffect, useRef, useState } from 'react';
import data from '../data/portfolioData';
import { matchAnswer, extractIntent } from '../utils/aiAssistant';
import Header from './Header';
import Hero from './Hero';
import Footer from './Footer';
import CustomCursor from './effects/CustomCursor';
import TopChat from './TopChat';
import About from './About';
import ExperienceSection from './ExperienceSection';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';
import '../index.css';

export default function Portfolio() {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState([{
    from: 'bot', text: `Hi! I'm an AI assistant built into this portfolio. Ask me about Swarnim's experiences, skills, or AI research interests.`
  }]);
  const [typing, setTyping] = useState(false);
  const expRef = useRef(null);
  const [active, setActive] = useState('about'); // about | experience | projects | skills | contact
  const [visible, setVisible] = useState('about');
  const contentRef = useRef(null);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [pendingIntent, setPendingIntent] = useState(null);

  useEffect(() => {
    function handler(e) {
      const { innerWidth, innerHeight } = window;
      setMouse({ x: e.clientX / innerWidth, y: e.clientY / innerHeight });
    }
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  // subtle parallax transforms
  const bgStyle = {
    transform: `translate3d(${(mouse.x - 0.5) * 30}px, ${(mouse.y - 0.5) * 20}px, 0)`,
    transition: 'transform 0.08s linear',
  };
  const avatarStyle = {
    transform: `translate3d(${(mouse.x - 0.5) * -20}px, ${(mouse.y - 0.5) * -10}px, 0) scale(1.02)`,
    transition: 'transform 0.12s linear',
  };

  function goToExperience() {
    askIntent('experience');
  }

  function handleAsk(e) {
  e?.preventDefault?.();
  const q = typeof e === 'string' ? e : query;
  if (!q?.trim()) return;
    // reset chat per new requirement
    setChat([]);
    setCurrentQuestion(q);
    // clear previously visible content immediately
    setVisible(null);
    setTyping(true);
  const intent = extractIntent(q);
    if (intent) {
      setActive(intent);
      setPendingIntent(intent);
    } else {
      setPendingIntent(null);
    }
  const matched = matchAnswer(q);
    if (matched) {
      const reply = typeof matched === 'string' ? matched : (
        `${matched.role} @ ${matched.company} (${matched.period})\n- ${matched.bullets.join('\n- ')}`
      );
      setTimeout(() => {
        setChat([{ from: 'bot', text: reply }]);
        setTyping(false);
        if (pendingIntent || intent) setVisible(pendingIntent || intent);
      }, 700);
    } else {
      setTimeout(() => {
        setChat([{ from: 'bot', text: `I couldn't find exact info — but Swarnim focuses on software engineering (SDE, infra, SRE) and actively explores AI research (CUDA/C++ experimentation). Try asking about 'CRED', 'CoinDCX', 'Projects', or 'Skills'.` }]);
        setTyping(false);
        if (pendingIntent || intent) setVisible(pendingIntent || intent);
      }, 700);
    }
    setQuery('');
    // ensure loader is in view between question and chat
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  // Allow chips and hero/nav to trigger a synthetic ask that also updates active/visible via the normal flow
  function askIntent(intent) {
    const prompts = {
      about: "Tell me about yourself",
      experience: "Show me your experience",
      projects: "Show me your projects",
      skills: "What skills do you have?",
      contact: "How can I contact you?",
    };
    handleAsk(prompts[intent] || intent);
  }

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [visible]);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      <CustomCursor />
      <div className="relative overflow-hidden">
        {/* background swirl layer */}
        <div className="absolute inset-0 -z-10 select-none">
          <div style={bgStyle} className="absolute left-1/2 top-1/4 w-[900px] h-[700px] rounded-full opacity-30 blur-3xl bg-gradient-to-r from-green-200 via-pink-100 to-yellow-100 -translate-x-1/2" />
        </div>

        <Header data={data} goToExperience={goToExperience} />
        <Hero data={data} avatarStyle={avatarStyle} goToExperience={goToExperience} query={query} setQuery={setQuery} handleAsk={handleAsk} />
      </div>
      {/* Question at top of results area */}
      {currentQuestion && (
        <section className="container mx-auto px-6 mt-4">
          <div className="max-w-3xl mx-auto text-sm text-gray-600">
            <span className="px-3 py-1.5 rounded-full bg-gray-100">Q:</span>
            <span className="ml-2">{currentQuestion}</span>
          </div>
        </section>
      )}

      {/* Loading in between while thinking */}
      {typing && (
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow flex items-center gap-3">
            <div className="typing"><span></span><span></span><span></span></div>
            <div className="text-sm text-gray-600">Thinking…</div>
          </div>
        </div>
      )}

      {/* Intent-driven content reveal in the middle */}
      <div ref={contentRef}>
        {!typing && visible === 'about' && (
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <About data={data} />
            </div>
          </div>
        )}
        {!typing && visible === 'experience' && (
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <ExperienceSection experiences={data.experiences} />
            </div>
          </div>
        )}
        {!typing && visible === 'projects' && (
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Projects projects={data.projects} />
            </div>
          </div>
        )}
        {!typing && visible === 'skills' && (
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Skills skills={data.skills} />
            </div>
          </div>
        )}
        {!typing && visible === 'contact' && (
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Contact data={data} />
            </div>
          </div>
        )}
      </div>

  {/* Fixed bottom chat input with chips */}
  <TopChat query={query} setQuery={setQuery} handleAsk={handleAsk} active={active} onAskIntent={askIntent} />
      <Footer />
    </div>
  );
}
