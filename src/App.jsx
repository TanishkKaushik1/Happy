
import React, { useState } from 'react';
import './App.css';
import { Suspense, lazy } from 'react';
const LandingPage = lazy(() => import('./components/LandingPage'));
const MainPage = lazy(() => import('./components/MainPage'));

function App() {
  const [showMain, setShowMain] = useState(false);

  return (
    <Suspense fallback={<div className="w-full h-screen flex items-center justify-center text-xl text-pink-400">Loading...</div>}>
      {showMain ? (
        <MainPage onBack={() => setShowMain(false)} />
      ) : (
        <LandingPage onContinue={() => setShowMain(true)} />
      )}
    </Suspense>
  );
}

export default App;
