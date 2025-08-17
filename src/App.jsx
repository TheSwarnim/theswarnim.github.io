import React, { useEffect, useSyncExternalStore, useMemo } from 'react';
import Home from './pages/Home';
import Chat from './pages/Chat';

function subscribe(listener) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

function getSnapshot() {
  return window.location.hash || '#/';
}

function App() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const route = useMemo(() => (hash.startsWith('#/chat') ? 'chat' : 'home'), [hash]);
  return route === 'chat' ? <Chat /> : <Home />;
}

export default App;
