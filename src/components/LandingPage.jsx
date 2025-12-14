import React, { useState } from 'react';


function AnimatedBalloons() {
  const colors = ['pink', 'blue', 'green', 'yellow', 'purple'];
  const balloons = Array.from({ length: 18 }).map((_, i) => {
    const color = colors[i % colors.length];
    const left = Math.random() * 98;
    const delay = Math.random() * 10;
    const style = {
      left: `${left}vw`,
      animationDelay: `${delay}s`,
      bottom: '-14vh',
      width: '2.7em',
      height: '3.8em',
    };
    return <div key={i} className={`balloon balloon-animated ${color}`} style={style}></div>;
  });
  return (
    <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-0">
      {balloons}
    </div>
  );
}



function CatEars() {
  const [hover, setHover] = useState(false);
  return (
    <div className="flex flex-col items-center relative">
      <span
        className="cat-ears inline-block relative transition-transform duration-200"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        title="Pet me!"
      >
        <span
          className="cat-ear left"
          style={{
            width: '1.3em',
            height: '1.3em',
            background: '#f5c2e7',
            position: 'absolute',
            left: '-1.2em',
            top: '-1.1em',
            borderRadius: '50% 50% 0 0',
            zIndex: 2,
            transform: hover ? 'scaleY(1.18) scaleX(1.05) rotate(-20deg)' : 'rotate(-20deg)',
            transition: 'transform 0.25s cubic-bezier(.68,-0.55,.27,1.55), width 0.2s, height 0.2s',
          }}
        ></span>
        <span
          className="cat-ear right"
          style={{
            width: '1.3em',
            height: '1.3em',
            background: '#f5c2e7',
            position: 'absolute',
            right: '-1.2em',
            top: '-1.1em',
            borderRadius: '50% 50% 0 0',
            zIndex: 2,
            transform: hover ? 'scaleY(1.18) scaleX(1.05) rotate(20deg)' : 'rotate(20deg)',
            transition: 'transform 0.25s cubic-bezier(.68,-0.55,.27,1.55), width 0.2s, height 0.2s',
          }}
        ></span>
        <span
          className="cat-face inline-block relative"
          style={{ width: '3.5rem', height: '2.5rem', zIndex: 2 }}
        >
          {/* Eyes */}
          <span className="absolute left-[28%] top-[38%] text-[1.1rem] text-white">{hover ? 'U' : '•'}</span>
          <span className="absolute left-[62%] top-[38%] text-[1.1rem] text-white">{hover ? 'U' : '•'}</span>
          {/* Nose/Mouth uwu */}
          <span className="absolute left-[48%] top-[54%] text-[1.1rem]" style={{ color: '#f5c2e7' }}>{hover ? 'w' : 'ᴥ'}</span>
          {/* Whiskers */}
          <span className="absolute left-[10%] top-[55%] text-[1.1rem] text-white">{hover ? '~' : '='}</span>
          <span className="absolute left-[80%] top-[55%] text-[1.1rem] text-white">{hover ? '~' : '='}</span>
        </span>
      </span>
      {/* Animated paws holding the message */}
      <div className="flex w-full justify-center gap-10 -mb-4 z-20">
        <span className="paw-prints animated-paw scale-x-125 rotate-[25deg] -translate-y-2" style={{ fontSize: '2.2rem' }}>🐾</span>
        <span className="paw-prints animated-paw scale-x-125 -rotate-[25deg] -translate-y-2" style={{ fontSize: '2.2rem' }}>🐾</span>
      </div>
    </div>
  );
}

function PawPrints() {
  return (
    <div
      className="paw-prints animated-paw"
      title="Paw prints!"
    >
      🐾
    </div>
  );
}



function Cake({ left }) {
  // Simple SVG cake illustration
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ position: 'absolute', bottom: '-10px', [left ? 'left' : 'right']: '-10px', zIndex: 2 }}>
      <ellipse cx="30" cy="50" rx="22" ry="7" fill="#b5e8e0" />
      <rect x="12" y="28" width="36" height="22" rx="8" fill="#f5c2e7" stroke="#a6adc8" strokeWidth="2" />
      <rect x="16" y="38" width="28" height="8" rx="4" fill="#f9e2af" />
      <rect x="24" y="20" width="12" height="10" rx="4" fill="#cba6f7" />
      <rect x="28" y="10" width="4" height="10" rx="2" fill="#f38ba8" />
      <circle cx="30" cy="10" r="2.5" fill="#f9e2af" />
    </svg>
  );
}

function LandingPage({ onContinue }) {
  return (
    <div className="relative w-full min-h-0 flex items-center justify-center py-0 md:py-0">
      <AnimatedBalloons />
      <div className="birthday-card relative overflow-hidden z-10 max-w-lg w-full mx-auto rounded-3xl shadow-2xl bg-white/90 p-8 flex flex-col items-center">
        <CatEars />
        <h1 className="birthday-message text-4xl md:text-5xl font-extrabold text-pink-600 mt-2 mb-3 text-center drop-shadow-lg relative z-10">Happy Birthday Tanvi!!!!</h1>
        <div className="flex justify-center gap-3 my-3">
          <PawPrints />
          <PawPrints />
        </div>
        <div className="birthday-subtext text-lg text-gray-700 mb-8 text-center">
          Welcome to your purr-fect birthday surprise!<br />
          Click the button below to for more!!!
        </div>
        <button className="cute-btn px-6 py-2 rounded-full bg-pink-400 hover:bg-pink-500 text-white font-bold shadow transition-all duration-200 mb-4" onClick={onContinue}>
         Click Here ✨
        </button>
        <div className="flex w-full justify-between">
          <Cake />
          <Cake left />
        </div>
      </div>
    </div>
  );
}

export default LandingPage;