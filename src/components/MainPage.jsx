  // Cute/funny birthday quotes with random positions
  const quotes = [
    {
      text: "You're not getting older, you're leveling up! 🎮",
      anim: 'bounce',
      pos: { top: '20%', left: '7%' },
    },
    {
      text: "Birthdays are nature’s way of telling us to eat more cake! 🍰",
      anim: 'spin',
      pos: { top: '22%', right: '8%' },
    },
    {
      text: "Smile! It’s your day to be spoiled. 😸",
      anim: 'wiggle',
      pos: { bottom: '18%', left: '12%' },
    },
    {
      text: "May your day be as sweet as you are! 🍭",
      anim: 'pop',
      pos: { bottom: '18%', right: '10%' },
    },
   
  ];

  // Animation keyframes (add to a <style> tag below)
  const quoteAnims = {
    bounce: { animation: 'quote-bounce 1.2s infinite alternate' },
    spin: { animation: 'quote-spin 2.5s linear infinite' },
    wiggle: { animation: 'quote-wiggle 1.1s infinite alternate' },
    pop: { animation: 'quote-pop 1.3s infinite alternate' },
    fade: { animation: 'quote-fade 2.2s infinite alternate' },
  };
import { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Html, Stage } from '@react-three/drei';

const MODEL_PATH = '/models/birthday%20cake.glb';

function CakeModel() {
  const { scene } = useGLTF(MODEL_PATH);
  return <primitive object={scene} scale={0.9} position={[0, -0.6, 0]} />;
}
useGLTF.preload(MODEL_PATH);

function MainPage({ onBack }) {
    const [candlesLit, setCandlesLit] = useState(true);
    // Candle flame animation (simple CSS/JS, not Blender)
    const candleCount = 7;
    const CandleFlames = () => (
      <div
        className="flex justify-center gap-2"
        style={{
          position: 'absolute',
          top: '-2.5rem', // above the white bg
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: candleCount }).map((_, i) => (
          <span
            key={i}
            className={`inline-block transition-opacity duration-300 ${candlesLit ? 'opacity-100' : 'opacity-0'}`}
            style={{
              fontSize: '1.5rem',
              filter: 'drop-shadow(0 0 6px #ffd700)',
              animation: candlesLit ? `flicker 0.7s infinite alternate ${i * 0.1}s` : 'none',
            }}
            role="img"
            aria-label="Candle Flame"
          >
            🔥
          </span>
        ))}
      </div>
    );
  const [hover, setHover] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const audioRef = useRef(null);

  // Play audio on mount and when toggled
  useEffect(() => {
    if (audioRef.current && audioOn) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) playPromise.catch(() => {});
    } else if (audioRef.current && !audioOn) {
      audioRef.current.pause();
    }
  }, [audioOn]);

  useEffect(() => {
    if (audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) playPromise.catch(() => {});
    }
  }, []);

  const handleAudioToggle = () => setAudioOn((p) => !p);

    return (
      <>
        {/* Top-left paw (back) */}
        <span
          className="fixed top-5 left-5 text-3xl text-pink-400 cursor-pointer z-20 transition-transform duration-200 select-none"
          style={{
            filter: hover ? 'drop-shadow(0 0 8px #ff69b4)' : 'none',
            transform: hover ? 'scale(1.18) rotate(-10deg)' : 'none',
          }}
          onClick={onBack}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          title={hover ? 'Go back to the landing page' : ''}
        >
          🐾
        </span>

        {/* Top-right audio toggle */}
        <button
          className="fixed top-5 right-5 text-3xl z-20 bg-white/80 rounded-full p-2 shadow hover:bg-pink-100 transition-colors duration-200"
          onClick={handleAudioToggle}
          aria-label={audioOn ? 'Pause music' : 'Play music'}
        >
          {audioOn ? <span role="img" aria-label="Pause">🔊</span> : <span role="img" aria-label="Play">🔈</span>}
        </button>

        <audio ref={audioRef} loop src="/happy-birthday-334876.mp3" />

        {/* Centered 3D model, no white box */}
        <div className="flex items-center justify-center w-full h-full bg-white/60 relative" style={{overflow: 'visible'}}>
          <CandleFlames />
          <Canvas dpr={[1, 2]} camera={{ position: [0, 2.2, 10.2], fov: 40 }} style={{ width: '60vw', height: '40vh' }}>
            <Suspense fallback={<Html>Loading 3D model...</Html>}>
              <Stage environment="city" intensity={0.6} contactShadow adjustCamera={true}>
                <CakeModel />
              </Stage>
              <OrbitControls enablePan={false} enableZoom={true} maxPolarAngle={Math.PI / 2} />
            </Suspense>
          </Canvas>
        </div>

        {/* Blow out the candles button */}
        <div className="w-full flex flex-col items-center mt-2" style={{ zIndex: 25, position: 'relative' }}>
          <button
            className="cute-btn mt-2"
            onClick={() => setCandlesLit(false)}
            disabled={!candlesLit}
            style={{ opacity: candlesLit ? 1 : 0.5 }}
          >
            Blow out the candles!
          </button>
        </div>
        <style>{`
          @keyframes flicker {
            0% { opacity: 1; filter: drop-shadow(0 0 8px #ffd700); }
            50% { opacity: 0.7; filter: drop-shadow(0 0 16px #fff176); }
            100% { opacity: 1; filter: drop-shadow(0 0 8px #ffd700); }
          }
        `}</style>

        {/* Animated birthday quotes floating around the page */}
        {quotes.map((q, i) => (
          <div
            key={i}
            className="text-lg md:text-xl font-semibold text-pink-300 text-center select-none pointer-events-none"
            style={{
              position: 'fixed',
              zIndex: 30,
              maxWidth: '32vw',
              ...q.pos,
              ...quoteAnims[q.anim],
              textShadow: '0 2px 8px #1e1e28',
              fontWeight: 600,
              userSelect: 'none',
            }}
          >
            {q.text}
          </div>
        ))}

        {/* Keyframes for quote animations */}
        <style>{`
          @keyframes quote-bounce {
            0% { transform: translateY(0); }
            100% { transform: translateY(-18px) scale(1.08); }
          }
          @keyframes quote-spin {
            0% { transform: rotate(-2deg); }
            100% { transform: rotate(8deg); }
          }
          @keyframes quote-wiggle {
            0% { transform: rotate(-6deg) scale(1); }
            100% { transform: rotate(6deg) scale(1.04); }
          }
          @keyframes quote-pop {
            0% { transform: scale(1); }
            100% { transform: scale(1.13); color: #f5c2e7; }
          }
          @keyframes quote-fade {
            0% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}</style>
        
          {/* Personalized birthday message above the box, styled as an arc */}
          <div className="w-full flex flex-col items-center" style={{ position: 'absolute', top: '7vh', left: 0, zIndex: 10, pointerEvents: 'none' }}>
            <svg width="900" height="120" viewBox="0 0 900 120" style={{ maxWidth: '98vw', height: '100px', display: 'block' }}>
              <defs>
                <path id="arcPath" d="M 60 100 Q 450 0 840 100" fill="transparent" />
              </defs>
              <text width="900" fill="#f472b6" fontSize="2.3rem" fontWeight="bold" letterSpacing="2.5px" textAnchor="middle" style={{ filter: 'drop-shadow(0 2px 8px #1e1e28)' }}>
                <textPath href="#arcPath" startOffset="50%" alignmentBaseline="middle">
                  Happy Birthday Tanvi Chaudhary!
                </textPath>
              </text>
            </svg>
          </div>
      </>
    );
}

export default MainPage;