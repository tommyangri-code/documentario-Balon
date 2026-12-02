import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ParallaxItem } from './components/ParallaxItem';
import { storyData } from './data/storyData';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Traccia lo scroll dell'intera pagina
  const { scrollYProgress } = useScroll();

  // Mantiene lo scroll morbido ma si ferma subito quando smetti di scrollare
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Limita fisicamente la velocità massima della rotella del mouse
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      // Velocità massima in pixel per ogni scatto di rotella
      // Abbassa (es. 40) per andare più piano, alza (es. 90) per andare più veloce
      const MAX_DELTA = 60;
      const clampedDelta = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, e.deltaY));

      window.scrollBy(0, clampedDelta);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // Bottone Mappa: si ingrandisce solo nell'ultimo 10% del documentario
  const buttonScale = useTransform(smoothProgress, [0.9, 1], [1, 2]);
  const buttonOpacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const mapLinkPointer = useTransform(smoothProgress, (v) => v > 0.9 ? 'auto' : 'none');

  return (
    // Altezza massiccia per gestire comodamente 30 elementi distribuiti nel tempo
    <div ref={containerRef} style={{ height: '8000vh', backgroundColor: '#0a0a0a', color: '#fff' }}>
      
      {/* Il Viewport che rimane incollato allo schermo */}
      <div 
        className="sticky-viewport" 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          height: '100vh', 
          width: '100vw', 
          overflow: 'hidden' 
        }}
      >
        
        {/* Renderizziamo tutti gli elementi dinamicamente */}
        {storyData.map((item) => (
          <ParallaxItem 
            key={item.id} 
            item={item} 
            scrollYProgress={smoothProgress} 
            audioEnabled={audioEnabled}
          />
        ))}

        <button
  onClick={() => setAudioEnabled((prev) => !prev)}
  style={{
    position: 'absolute',
    top: '24px',
    right: '28px',
    zIndex: 100,
    background: 'rgba(15, 15, 15, 0.65)',
    backdropFilter: 'blur(6px)',
    color: audioEnabled ? '#e0b868' : '#f4f4f4',
    border: `1px solid ${audioEnabled ? '#e0b868' : 'rgba(255, 255, 255, 0.35)'}`,
    borderRadius: '999px',
    padding: '8px 16px',
    fontFamily: "'Montserrat', sans-serif",
    fontSize: '0.8rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
  }}
>
  {audioEnabled ? '🔊 Audio ON' : '🔇 Attiva Audio'}
</button>

        {/* Link Dinamico alla Mappa (centrato in basso) */}
        <motion.a 
          href="#mappa"
          style={{ 
            position: 'absolute',
            bottom: '3rem',
            left: '50%',
            translateX: '-50%',
            scale: buttonScale, 
            opacity: buttonOpacity,
            pointerEvents: mapLinkPointer as any,
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textDecoration: 'none',
            color: '#fff'
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
          </svg>
          <span style={{ marginTop: '10px', fontSize: '0.7rem', fontWeight: 'bold' }}>
            Esplora la Mappa
          </span>
        </motion.a>

      </div>
    </div>
  );
}

export default App;