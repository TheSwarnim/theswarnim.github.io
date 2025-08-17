import React, { useEffect, useRef, useState } from 'react';
import data from '../data/portfolioData';
import TopChat from '../components/TopChat';
import About from '../components/About';
import ExperienceSection from '../components/ExperienceSection';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { matchAnswer, extractIntent } from '../utils/aiAssistant';

export default function Chat() {
  const [query, setQuery] = useState('');
  const [typing, setTyping] = useState(false);
  const [active, setActive] = useState('about');
  const [visible, setVisible] = useState('about');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [imgOk, setImgOk] = useState(true);
  const contentRef = useRef(null);
  const chatRef = useRef(null);
  const questionRef = useRef(null);
  const [chatH, setChatH] = useState(112); // default approx height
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
    if (intent) {
      setActive(intent);
    }
    const matched = matchAnswer(q);
    const apply = () => {
      setTyping(false);
      if (intent) setVisible(intent);
    };
    setTimeout(() => apply(matched), 600);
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
    // measure chat height and update on resize
    function measure() {
      if (chatRef.current) {
        const h = chatRef.current.getBoundingClientRect().height;
        if (h && Math.abs(h - chatH) > 2) setChatH(h);
      }
      if (questionRef.current) {
        const hq = questionRef.current.getBoundingClientRect().height + 24; // include outer gap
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

  // Control question visibility with fade-out when typing stops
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

  // Re-measure when top area content changes (avatar scale/question show)
  useEffect(() => {
    if (questionRef.current) {
      const hq = questionRef.current.getBoundingClientRect().height + 24;
      if (hq && Math.abs(hq - qH) > 2) setQH(hq);
    }
  }, [showQuestion, fadeOutQ, typing]);

  return (
    <div className="h-screen bg-white text-gray-900 font-sans antialiased overflow-hidden">
      {/* Top header: avatar (always) and question (only while loading) */}
      <div ref={questionRef} className="px-3 sm:px-4 pt-3 sm:pt-4 md:px-6">
        <div className="mx-auto max-w-3xl flex flex-col items-center">
          {/* Avatar/logo: scales based on loading; click to go home */}
          <button
            onClick={() => (window.location.hash = '#/')}
            aria-label="Go to home"
            className={`relative rounded-full bg-white border shadow transition-all duration-300 ease-out overflow-hidden flex items-center justify-center ${typing ? 'w-20 h-20 md:w-24 md:h-24' : 'w-9 h-9 md:w-12 md:h-12'}`}
          >
            <img
              src="https://avatars.githubusercontent.com/u/583231?v=4"
              alt={data.name || 'avatar'}
              className="w-full h-full object-cover"
            />
            <span className={`absolute -bottom-1 -right-1 rounded-full bg-black text-white font-semibold leading-none flex items-center justify-center ${typing ? 'text-xs w-6 h-6' : 'text-[10px] w-4 h-4'}`}
              title={data.name || 'Me'}>
              {(data.name && data.name[0] ? data.name[0].toUpperCase() : 'S')}
            </span>
          </button>

          {/* Question panel shown only while thinking, with fade-out on complete */}
          {showQuestion && (
            <div className={`w-full mt-2 sm:mt-3 rounded-2xl border bg-white shadow px-3 sm:px-4 py-3 sm:py-4 transition-opacity duration-200 ${fadeOutQ ? 'opacity-0' : 'opacity-100'}`}>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-full bg-gray-300" />
                <span className="font-medium">Question</span>
              </div>
              <p className="mt-1 text-sm sm:text-base md:text-xl leading-6 sm:leading-7 text-gray-900">{currentQuestion}</p>
            </div>
          )}
        </div>
      </div>

      {/* Middle scroll-only region */}
      <div
        ref={contentRef}
        className="px-3 sm:px-4 md:px-6"
        style={{
          overflowY: 'auto',
          height: `calc(100vh - ${chatH + qH + 24}px)`,
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        <div className="mx-auto max-w-3xl">
          {typing && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow flex items-center gap-3">
              <div className="typing"><span></span><span></span><span></span></div>
              <div className="text-sm text-gray-600">Thinking…</div>
            </div>
          )}

          {!typing && visible === 'about' && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <About data={data} />
            </div>
          )}
          {!typing && visible === 'experience' && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <ExperienceSection experiences={data.experiences} />
            </div>
          )}
          {!typing && visible === 'projects' && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Projects projects={data.projects} />
            </div>
          )}
          {!typing && visible === 'skills' && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Skills skills={data.skills} />
            </div>
          )}
          {!typing && visible === 'contact' && (
            <div className="mt-6 p-6 rounded-2xl border bg-white shadow animate-fade-in-up">
              <Contact data={data} />
            </div>
          )}
        </div>
      </div>

      {/* Bottom fixed chat; we pass ref for measuring height */}
      <TopChat outerRef={chatRef} query={query} setQuery={setQuery} handleAsk={handleAsk} active={active} onAskIntent={askIntent} />
    </div>
  );
}
