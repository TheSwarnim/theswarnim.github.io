import React, { useEffect, useRef, useState } from 'react';
import data from '../data/portfolioData';
import TopChat from '../components/TopChat';
import About from '../components/About';
import ExperienceSection from '../components/ExperienceSection';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Background from '../components/effects/Background';
import { matchAnswer, extractIntent } from '../utils/aiAssistant';
import { ArrowLeft } from 'lucide-react';

export default function Chat() {
  const [query, setQuery] = useState('');
  const [typing, setTyping] = useState(false);
  const [active, setActive] = useState('about');
  const [visible, setVisible] = useState('about');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const contentRef = useRef(null);
  const chatRef = useRef(null);
  const questionRef = useRef(null);
  const [chatH, setChatH] = useState(112);
  const [qH, setQH] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [fadeOutQ, setFadeOutQ] = useState(false);

  function handleAsk(e) {
    e?.preventDefault?.();
    const q = typeof e === 'string' ? e : query;
    if (!q?.trim()) return;
    setCurrentQuestion(q);
    setVisible(null);
    setTyping(true);
    const intent = extractIntent(q);
    if (intent) setActive(intent);
    setTimeout(() => {
      setTyping(false);
      if (intent) setVisible(intent);
    }, 600);
    setQuery('');
    setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  }

  function askIntent(intent) {
    const prompts = {
      about: 'Tell me about yourself',
      experience: 'Show me your experience',
      projects: 'Show me your projects',
      skills: 'What skills do you have?',
      contact: 'How can I contact you?',
    };
    handleAsk(prompts[intent] || intent);
  }

  useEffect(() => {
    if (!location.hash.includes('/chat')) location.hash = '#/chat';
    const prefill = sessionStorage.getItem('prefill');
    if (prefill) {
      sessionStorage.removeItem('prefill');
      setTimeout(() => handleAsk(prefill), 0);
    }
    function measure() {
      if (chatRef.current) {
        const h = chatRef.current.getBoundingClientRect().height;
        if (h && Math.abs(h - chatH) > 2) setChatH(h);
      }
      if (questionRef.current) {
        const hq = questionRef.current.getBoundingClientRect().height + 24;
        if (hq && Math.abs(hq - qH) > 2) setQH(hq);
      }
    }
    measure();
    const ro = new ResizeObserver(measure);
    if (chatRef.current) ro.observe(chatRef.current);
    if (questionRef.current) ro.observe(questionRef.current);
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (typing && currentQuestion) {
      setShowQuestion(true);
      setFadeOutQ(false);
    } else if (showQuestion) {
      setFadeOutQ(true);
      const t = setTimeout(() => { setShowQuestion(false); setFadeOutQ(false); }, 220);
      return () => clearTimeout(t);
    }
  }, [typing, currentQuestion]);

  useEffect(() => {
    if (questionRef.current) {
      const hq = questionRef.current.getBoundingClientRect().height + 24;
      if (hq && Math.abs(hq - qH) > 2) setQH(hq);
    }
  }, [showQuestion, fadeOutQ, typing]);

  return (
    <div className="h-screen bg-surface text-gray-100 font-sans antialiased overflow-hidden relative">
      <Background />

      <div ref={questionRef} className="relative px-3 sm:px-4 pt-3 sm:pt-4 md:px-6">
        <div className="mx-auto max-w-3xl flex items-center justify-between mb-2">
          <button
            onClick={() => (window.location.hash = '#/')}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-accent-cyan transition-colors"
          >
            <ArrowLeft size={16} /> Back to portfolio
          </button>
        </div>
        <div className="mx-auto max-w-3xl flex flex-col items-center">
          <button
            onClick={() => (window.location.hash = '#/')}
            aria-label="Go to home"
            className={`relative rounded-full border border-white/10 shadow-lg transition-all duration-300 ease-out overflow-hidden flex items-center justify-center ${typing ? 'w-20 h-20 md:w-24 md:h-24' : 'w-10 h-10 md:w-12 md:h-12'}`}
          >
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
          </button>

          {showQuestion && (
            <div className={`w-full mt-2 sm:mt-3 glass rounded-2xl px-3 sm:px-4 py-3 sm:py-4 transition-opacity duration-200 ${fadeOutQ ? 'opacity-0' : 'opacity-100'}`}>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
                <span className="font-mono uppercase tracking-widest">Question</span>
              </div>
              <p className="mt-1 text-sm sm:text-base md:text-xl leading-6 sm:leading-7 text-white">{currentQuestion}</p>
            </div>
          )}
        </div>
      </div>

      <div
        ref={contentRef}
        className="px-3 sm:px-4 md:px-6 relative"
        style={{
          overflowY: 'auto',
          height: `calc(100vh - ${chatH + qH + 24}px)`,
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        <div className="mx-auto max-w-3xl">
          {typing && (
            <div className="mt-6 p-6 rounded-2xl glass flex items-center gap-3">
              <div className="typing"><span></span><span></span><span></span></div>
              <div className="text-sm text-gray-400">Thinking…</div>
            </div>
          )}

          {!typing && visible === 'about' && (
            <div className="mt-6 p-6 rounded-2xl glass animate-fade-in-up">
              <About data={data} />
            </div>
          )}
          {!typing && visible === 'experience' && (
            <div className="mt-6 p-6 rounded-2xl glass animate-fade-in-up">
              <ExperienceSection experiences={data.experiences} />
            </div>
          )}
          {!typing && visible === 'projects' && (
            <div className="mt-6 p-6 rounded-2xl glass animate-fade-in-up">
              <Projects projects={data.projects} />
            </div>
          )}
          {!typing && visible === 'skills' && (
            <div className="mt-6 p-6 rounded-2xl glass animate-fade-in-up">
              <Skills skills={data.skills} />
            </div>
          )}
          {!typing && visible === 'contact' && (
            <div className="mt-6 p-6 rounded-2xl glass animate-fade-in-up">
              <Contact data={data} />
            </div>
          )}
        </div>
      </div>

      <TopChat outerRef={chatRef} query={query} setQuery={setQuery} handleAsk={handleAsk} active={active} onAskIntent={askIntent} />
    </div>
  );
}
