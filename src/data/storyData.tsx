import React from 'react';
import { motion } from 'framer-motion';

export interface ElementConfig {
  id: number;
  type: 'text' | 'image' | 'video';
  content?: React.ReactNode;
  src?: string;
  scrollTimes: number[]; // [inizio, pienamenteVisibile, inizioUscita, fine]
  y: string[];
  x: string[];
  opacity: number[];
  scale?: number[];
  zIndex: number;
  position: React.CSSProperties;
  width?: string;
  customStyle?: React.CSSProperties;
}

const rawStoryData: ElementConfig[] = [

  // --- INTRO: TITOLO ---
  {
    id: 1,
    type: 'text',
    scrollTimes: [0, 0.12, 0.29, 0.39],
    y: ['0vh', '-28vh', '-28vh', '-28vh'],
    x: ['0vw', '0vw', '0vw', '-45vw'],
    opacity: [1, 0.9, 0.9, 0],
    scale: [1, 0.7, 0.7, 0.7],
    zIndex: 10,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 2rem',
    },
    content: (
      <div>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
            fontWeight: 400,
            letterSpacing: '0.04em',
            lineHeight: 1.1,
            color: '#ffffff',
            marginBottom: '1.2rem',
          }}
        >
          La storia del{' '}
          <span style={{ fontWeight: 700, letterSpacing: '0.08em' }}>
            BALÔN
          </span>
        </h1>
      </div>
    ),
  },

  // --- INTRO: FRECCIA DI SCROLL IN BASSO ---
  {
    id: 2,
    type: 'text',
    scrollTimes: [0, 0.01, 0.03, 0.06],
    y: ['0vh', '0vh', '2vh', '5vh'],
    x: ['0vw', '0vw', '0vw', '0vw'],
    opacity: [1, 1, 0.5, 0],
    zIndex: 10,
    position: {
      bottom: '1.5cm',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
    },
    content: (
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width="110"
          height="36"
          viewBox="0 0 120 36"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: 0.85, display: 'block' }}
        >
          <path d="M 10 14 Q 35 10, 60 34 Q 85 10, 110 14" />
        </svg>
      </motion.div>
    ),
  },

  // --- SCENA 1: PRIMA FOTO A TUTTO SCHERMO ---
  {
    id: 3,
    type: 'image',
    src: '/immagini/Scena1.jpg',
    scrollTimes: [0.04, 0.14, 0.29, 0.39],
    y: ['0vh', '0vh', '0vh', '0vh'],
    x: ['0vw', '0vw', '0vw', '-30vw'],
    opacity: [0, 0.60, 0.60, 0],
    scale: [1.06, 1, 1, 1.03],
    zIndex: 1,
    position: {
      inset: 0,
    },
    width: '100vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      filter: 'contrast(0.9) saturate(0.8)',
    },
  },

  // --- INTRO: SOTTOTITOLO GIALLO (SPARISCE CON LA FRECCIA) ---
  {
    id: 4,
    type: 'text',
    scrollTimes: [0, 0.01, 0.03, 0.06],
    y: ['0vh', '-2vh', '-7vh', '-14vh'],
    x: ['0vw', '0vw', '0vw', '0vw'],
    opacity: [1, 1, 0.5, 0],
    zIndex: 10,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 2rem',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)',
          fontWeight: 300,
          letterSpacing: '0.12em',
          color: '#e0b868',
          textTransform: 'lowercase',
          marginTop: 'clamp(6rem, 10vw, 9rem)',
        }}
      >
        il mercato delle pulci tra i più grandi e storici d'Europa
      </p>
    ),
  },

  // --- SCENA 1: DATA "1856" (ENTRA DA SINISTRA) ---
  {
    id: 5,
    type: 'text',
    scrollTimes: [0.15, 0.21, 0.29, 0.39],
    x: ['-10vw', '0vw', '0vw', '-60vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 12,
    position: {
      top: '38vh',
      left: '8vw',
    },
    content: (
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(3.5rem, 6.5vw, 6rem)',
          fontWeight: 700,
          letterSpacing: '0.05em',
          lineHeight: 1,
          color: '#e0b868',
        }}
      >
        1856
      </div>
    ),
  },

  // --- SCENA 1: TESTO INTRODUTTIVO (ENTRA DA SINISTRA SUBITO DOPO) ---
  {
    id: 6,
    type: 'text',
    scrollTimes: [0.19, 0.25, 0.29, 0.39],
    x: ['-10vw', '0vw', '0vw', '-60vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 12,
    position: {
      top: '53vh',
      left: '8vw',
      width: 'clamp(280px, 38vw, 520px)',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1rem, 1.35vw, 1.25rem)',
          fontWeight: 300,
          lineHeight: 1.7,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          borderLeft: '2px solid #e0b868',
          paddingLeft: '1.2rem',
        }}
      >
        Le radici del mercato vengono piantate in Piazza della Repubblica, nel quartiere di Borgo Dora, a nord del centro.
      </p>
    ),
  },

  // --- NUOVA SCENA 2: ENTRATA DA DESTRA IN SOVRAPPOSIZIONE SU SCENA 1 ---
  {
    id: 27,
    type: 'image',
    src: '/immagini/Scena2.jpeg',
    scrollTimes: [0.29, 0.39, 0.67, 0.77],
    x: ['100vw', '0vw', '0vw', '0vw'],
    y: ['0vh', '0vh', '0vh', '-100vh'],
    opacity: [1, 1, 1, 1],
    scale: [1, 1, 1, 1],
    zIndex: 10,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
    },
    width: '100vw',
    customStyle: {
      width: '100vw',
      height: '100vh',
      maxWidth: 'none',
      objectFit: 'cover',
      objectPosition: 'center',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      boxShadow: '-20px 0 50px rgba(0, 0, 0, 0.75)',
      willChange: 'transform',
    },
  },

  // --- NUOVA SCENA 2: TESTO STORICO (FAUBOURG DE BALON) ---
  {
    id: 28,
    type: 'text',
    scrollTimes: [0.37, 0.42, 0.67, 0.75],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['-8vh', '0vh', '0vh', '-55vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 11,
    position: {
      top: '16vh',
      right: '8vw',
      width: 'clamp(300px, 44vw, 640px)',
      textAlign: 'right',
      pointerEvents: 'none',
    },
    content: (
      <p
        style={{
          margin: 0,
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.1rem, 1.65vw, 1.55rem)',
          fontWeight: 300,
          lineHeight: 1.55,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          borderRight: '3px solid #e0b868',
          paddingRight: '1.3rem',
        }}
      >
        Una mappa francese risalente al 1706 chiama già la
        zona{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          Faubourg de Balon
        </span>
        , decenni prima dei fratelli{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
          }}
        >
          Montgolfier
        </span>
        ,
      </p>
    ),
  },

  // --- NUOVA SCENA 2: SECONDA FRASE (PALLONE ELASTICO — IN BASSO A SX) ---
  {
    id: 29,
    type: 'text',
    scrollTimes: [0.50, 0.54, 0.67, 0.75],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['7vh', '0vh', '0vh', '-55vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 11,
    position: {
      bottom: '16vh',
      left: '8vw',
      width: 'clamp(280px, 40vw, 580px)',
      textAlign: 'left',
      pointerEvents: 'none',
    },
    content: (
      <p
        style={{
          margin: 0,
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.1rem, 1.65vw, 1.55rem)',
          fontWeight: 300,
          lineHeight: 1.55,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          borderLeft: '3px solid #e0b868',
          paddingLeft: '1.3rem',
        }}
      >
        legandola piuttosto al gioco popolare del{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          pallone elastico
        </span>
        ...
      </p>
    ),
  },

  // --- NUOVA SCENA 2: PALLA ELASTICA CHE ENTRA DA SX E RIMBALZA SULLA FRASE ---
  {
    id: 30,
    type: 'image',
    src: '/immagini/pallaScena2.png',
    scrollTimes: [0.58, 0.60, 0.615, 0.625, 0.64, 0.65, 0.66, 0.67, 0.75],
    x: ['-18vw', '4vw', '10vw', '14vw', '20vw', '24vw', '28vw', '31vw', '33vw'],
    y: ['-28vh', '0vh', '-16vh', '-16vh', '0vh', '-8vh', '0vh', '0vh', '-55vh'],
    opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0],
    zIndex: 12,
    position: {
      bottom: '27vh',
      left: '8vw',
      width: 'clamp(52px, 5.5vw, 88px)',
      pointerEvents: 'none',
    },
    width: 'clamp(52px, 5.5vw, 88px)',
    customStyle: {
      width: '100%',
      height: 'auto',
      display: 'block',
      filter: 'drop-shadow(0 8px 12px rgba(0, 0, 0, 0.55))',
      willChange: 'transform',
    },
  },

  // --- NUOVA SCENA 3 (EX SCENA 2): ENTRA DAL BASSO SPINGENDO SU SCENA 2 ---
  {
    id: 7,
    type: 'image',
    src: '/immagini/Scena3.jpeg',
    scrollTimes: [0.67, 0.77, 1.00, 1.32, 1.50],
    x: ['0vw', '0vw', '0vw', '-18vw', '-28vw'],
    y: ['100vh', '0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1, 0],
    scale: [1, 1, 1, 1, 1],
    zIndex: 30,
    position: {
      top: 0,
      left: 0,
    },
    width: '100vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      willChange: 'transform',
      borderTop: '3px solid #ffffff',
      boxSizing: 'border-box',
    },
  },

  // --- NUOVA SCENA 3: TESTO CHE ESCE DA DIETRO L'UOMO A SINISTRA ---
  {
    id: 9,
    type: 'text',
    scrollTimes: [0.78, 0.85, 1.00, 1.10],
    x: ['-12vw', '0vw', '0vw', '-18vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 31,
    position: {
      top: '60vh',
      left: '18vw',
      width: 'clamp(240px, 30vw, 440px)',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.05rem, 1.45vw, 1.35rem)',
          fontWeight: 300,
          lineHeight: 1.6,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.9)',
        }}
      >
        Il mercato si teneva ogni Sabato e ospitava{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          feramiù
        </span>{' '}
        (ferravecchi) e{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          rigattieri
        </span>{' '}
      </p>
    ),
  },

  // --- NUOVA SCENA 3: SAGOMA UOMO A SINISTRA IN PRIMO PIANO ---
  {
    id: 8,
    type: 'image',
    src: '/immagini/scena2PP.png',
    scrollTimes: [0.67, 0.77, 1.00, 1.32, 1.50],
    x: ['0vw', '0vw', '0vw', '-18vw', '-28vw'],
    y: ['100vh', '0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1, 0],
    scale: [1, 1, 1, 1, 1],
    zIndex: 32,
    position: {
      top: 0,
      left: 0,
      pointerEvents: 'none',
    },
    width: '100vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      willChange: 'transform',
    },
  },

  // --- NUOVA SCENA 3: SAGOMA UOMO A DESTRA IN PRIMO PIANO ---
  {
    id: 10,
    type: 'image',
    src: '/immagini/scena2PPv2.png',
    scrollTimes: [0.67, 0.77, 1.00, 1.32, 1.50],
    x: ['0vw', '0vw', '0vw', '-18vw', '-28vw'],
    y: ['100vh', '0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1, 0],
    scale: [1, 1, 1, 1, 1],
    zIndex: 32,
    position: {
      top: 0,
      left: 0,
      pointerEvents: 'none',
    },
    width: '100vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      willChange: 'transform',
    },
  },

  // --- NUOVA SCENA 3: TESTO CHE ESCE DA DIETRO L'UOMO A DESTRA ---
  {
    id: 11,
    type: 'text',
    scrollTimes: [0.89, 0.94, 1.00, 1.10],
    x: ['15vw', '0vw', '0vw', '20vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 31,
    position: {
      top: '60vh',
      right: '28vw',
      width: 'clamp(240px, 30vw, 440px)',
      textAlign: 'right',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.05rem, 1.45vw, 1.35rem)',
          fontWeight: 300,
          lineHeight: 1.6,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.9)',
        }}
      >
        che vendevano a chi non poteva permettersi il nuovo
      </p>
    ),
  },

  // --- SCENA 3: IMMAGINE RITAGLIATA GRANDE CHE ENTRA DAL BORDO DESTRO ---
  {
    id: 14,
    type: 'image',
    src: '/immagini/ritaglioScena3.png',
    scrollTimes: [0.78, 0.85, 1.125, 1.135],
    x: ['35vw', '0vw', '0vw', '0vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 0],
    zIndex: 33,
    position: {
      bottom: 0,
      right: 0,
    },
    width: '90vw',
    customStyle: {
      maxWidth: 'none',
      height: 'auto',
      objectFit: 'contain',
      filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
      willChange: 'transform',
    },
  },
];

// Posizione condivisa da tutti i 4 pezzi del banchetto (così combaciano sempre al millimetro)
const banchettoPosition: React.CSSProperties = {
  left: '4vw',
  bottom: '10vh',
  width: 'clamp(300px, 44vw, 640px)',
  pointerEvents: 'none',
};

// Stile Hollow più leggero e trasparente
const hollowFill = 'rgba(255, 255, 255, 0.10)';
const hollowFillStrong = 'rgba(255, 255, 255, 0.18)';
const hollowStroke = 'rgba(255, 255, 255, 0.65)';
const hollowStrokeWidth = 0.9;

const atto2Data: ElementConfig[] = [
  // --- COLONNA VERTICALE CON VIDEO (LARGA 40vw) ---
  {
    id: 17,
    type: 'video',
    src: '/immagini/VideoScena4.mp4',
    scrollTimes: [0.25, 0.30, 0.325, 0.375],
    x: ['100vw', '44vw', '16vw', '-40vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1],
    zIndex: 40,
    position: {
      top: 0,
      left: 0,
    },
    width: '40vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      borderLeft: '2px solid rgba(255, 255, 255, 0.9)',
      borderRight: '2px solid rgba(255, 255, 255, 0.9)',
      boxSizing: 'border-box',
      willChange: 'transform',
    },
  },

  // --- FRASE INCOLLATA IN BASSO ALLA COLONNA VIDEO ---
  {
    id: 26,
    type: 'text',
    scrollTimes: [0.25, 0.30, 0.325, 0.375],
    x: ['100vw', '44vw', '16vw', '-40vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1],
    zIndex: 41,
    position: {
      bottom: 0,
      left: 0,
      width: '40vw',
      pointerEvents: 'none',
    },
    customStyle: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '4.5rem 2.2rem 12rem 2.2rem',
      background:
        'linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.45) 60%, transparent 100%)',
    },
    content: (
      <p
        style={{
          margin: 0,
          textAlign: 'center',
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(0.98rem, 1.15vw, 1.25rem)',
          fontWeight: 300,
          lineHeight: 1.5,
          letterSpacing: '0.03em',
          color: '#f4f4f4',
        }}
      >
        E la ricerca dell&apos;
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          affare
        </span>{' '}
        accendeva gli animi dei torinesi.
      </p>
    ),
  },

  // --- SCENA 4.5 (DE AMICIS): SFONDO REGISTRO CONTABILE (SCOPERTO DALLA COLONNA VIDEO) ---
  {
    id: 31,
    type: 'text',
    scrollTimes: [0.25, 0.375, 0.52, 0.56],
    x: ['100vw', '0vw', '0vw', '0vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 0],
    zIndex: 35,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
    },
    customStyle: {
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0a0a0a',
      backgroundImage: `
        linear-gradient(90deg, transparent 7.5vw, rgba(224, 184, 104, 0.16) 7.5vw, rgba(224, 184, 104, 0.16) calc(7.5vw + 1px), transparent calc(7.5vw + 1px)),
        linear-gradient(90deg, transparent 92.5vw, rgba(224, 184, 104, 0.12) 92.5vw, rgba(224, 184, 104, 0.12) calc(92.5vw + 1px), transparent calc(92.5vw + 1px)),
        repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(255, 255, 255, 0.045) 39px, rgba(255, 255, 255, 0.045) 40px)
      `,
      position: 'relative',
      overflow: 'hidden',
      willChange: 'transform',
    },
    content: (
      <div
        style={{
          position: 'absolute',
          top: '3.2vh',
          left: '9vw',
          right: '9vw',
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '0.72rem',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: 'rgba(224, 184, 104, 0.45)',
          textShadow: 'none',
        }}
      >
        <span>Registro d&apos;inventario — Borgo Dora</span>
        <span>Anno 1911 · Foglio n. ???</span>
      </div>
    ),
  },

  // --- SCENA 4.5: PIANO SFONDO — VOCI D'INVENTARIO LONTANE E SFOCATE (LENTE) ---
  {
    id: 32,
    type: 'text',
    scrollTimes: [0.33, 0.38, 0.52, 0.56],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['14vh', '4vh', '-20vh', '-28vh'],
    opacity: [0, 0.32, 0.32, 0],
    zIndex: 36,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '120vh',
      pointerEvents: 'none',
    },
    customStyle: {
      width: '100%',
      height: '100%',
      filter: 'blur(1.3px)',
      willChange: 'transform',
    },
    content: (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(0.75rem, 0.95vw, 0.9rem)',
          fontWeight: 300,
          letterSpacing: '0.06em',
          color: 'rgba(244, 244, 244, 0.7)',
          textShadow: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: '12vh', left: '10vw' }}>N. 014 — Sei bottoni d&apos;ottone, spaiati</div>
        <div style={{ position: 'absolute', top: '18vh', right: '11vw' }}>N. 019 — Lume a petrolio senza vetro</div>
        <div style={{ position: 'absolute', top: '31vh', left: '14vw', textDecoration: 'line-through' }}>N. 027 — Cornice ovale vuota, tarlata</div>
        <div style={{ position: 'absolute', top: '38vh', right: '14vw' }}>N. 034 — Stivale sinistro, suola chiodata</div>
        <div style={{ position: 'absolute', top: '52vh', left: '9vw' }}>N. 042 — Tavolo non databile</div>
        <div style={{ position: 'absolute', top: '61vh', right: '10vw', textDecoration: 'line-through' }}>N. 058 — Sette chiavi senza serratura</div>
        <div style={{ position: 'absolute', top: '74vh', left: '16vw' }}>N. 063 — Oggetto metallico non identificato</div>
        <div style={{ position: 'absolute', top: '82vh', right: '15vw' }}>N. 071 — Maniglia d&apos;ottone, vite mancante</div>
        <div style={{ position: 'absolute', top: '94vh', left: '11vw' }}>N. 084 — Bilancia a piatti, manca un peso</div>
        <div style={{ position: 'absolute', top: '103vh', right: '12vw' }}>N. 092 — Specchio incrinato, cornice dorata</div>
      </div>
    ),
  },

  // --- SCENA 4.5: PIANO INTERMEDIO — VOCI NITIDE E CORREZIONI (VELOCITÀ MEDIA) ---
  {
    id: 33,
    type: 'text',
    scrollTimes: [0.34, 0.39, 0.52, 0.56],
    x: ['0vw', '0vw', '-2.5vw', '-4vw'],
    y: ['24vh', '6vh', '-38vh', '-52vh'],
    opacity: [0, 0.62, 0.62, 0],
    zIndex: 37,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '130vh',
      pointerEvents: 'none',
    },
    customStyle: {
      width: '100%',
      height: '100%',
      willChange: 'transform',
    },
    content: (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(0.85rem, 1.15vw, 1.05rem)',
          fontWeight: 300,
          letterSpacing: '0.04em',
          color: 'rgba(244, 244, 244, 0.85)',
          textShadow: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: '15vh', left: '10vw' }}>
          <span style={{ color: '#e0b868', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>n. 108</span>{' '}
          — Caffettiera senza manico
        </div>
        <div style={{ position: 'absolute', top: '23vh', right: '10vw', textAlign: 'right' }}>
          <span style={{ textDecoration: 'line-through', opacity: 0.65 }}>n. 115 — Occhiali da vista (una sola lente)</span>{' '}
          <span style={{ color: '#e0b868', fontStyle: 'italic', fontSize: '0.85em' }}>non catalogabile</span>
        </div>
        <div style={{ position: 'absolute', top: '46vh', left: '9vw' }}>
          <span style={{ color: '#e0b868', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>n. 147</span>{' '}
          — Orologio da tasca fermo alle 4:10
        </div>
        <div style={{ position: 'absolute', top: '57vh', right: '9vw', textAlign: 'right' }}>
          <span style={{ color: '#e0b868', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>n. 162</span>{' '}
          — Ingranaggi di pendola, origine ignota
        </div>
        <div style={{ position: 'absolute', top: '76vh', left: '11vw' }}>
          <span style={{ textDecoration: 'line-through', opacity: 0.65 }}>n. 189 — Due cerniere, tre fibbie, un tappo</span>{' '}
          <span style={{ color: '#e0b868', fontStyle: 'italic', fontSize: '0.85em' }}>avanzi</span>
        </div>
        <div style={{ position: 'absolute', top: '89vh', right: '11vw', textAlign: 'right' }}>
          <span style={{ color: '#e0b868', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>n. 204</span>{' '}
          — Spartito senza finale
        </div>
        <div style={{ position: 'absolute', top: '108vh', left: '13vw' }}>
          <span style={{ color: '#e0b868', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>n. 231</span>{' '}
          — Tre volumi senza copertina
        </div>
      </div>
    ),
  },

  // --- SCENA 4.5: CITAZIONE CENTRALE DI EDMONDO DE AMICIS (FERMA E NITIDA) ---
  {
    id: 35,
    type: 'text',
    scrollTimes: [0.36, 0.40, 0.51, 0.55],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['4vh', '0vh', '0vh', '-4vh'],
    opacity: [0, 1, 1, 0],
    scale: [0.97, 1, 1, 1.02],
    zIndex: 38,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
    },
    customStyle: {
      width: 'clamp(310px, 62vw, 840px)',
      padding: '3rem 3.5rem',
      textAlign: 'center',
      background: 'radial-gradient(ellipse at center, rgba(10, 10, 10, 0.94) 42%, rgba(10, 10, 10, 0.65) 72%, transparent 100%)',
      willChange: 'transform, opacity',
    },
    content: (
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1.8rem',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(0.75rem, 0.95vw, 0.9rem)',
            fontWeight: 400,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#e0b868',
          }}
        >
          <span style={{ width: '36px', height: '1px', backgroundColor: 'rgba(224, 184, 104, 0.6)' }} />
          <span>Edmondo De Amicis · 1911</span>
          <span style={{ width: '36px', height: '1px', backgroundColor: 'rgba(224, 184, 104, 0.6)' }} />
        </div>

        <blockquote
          style={{
            margin: 0,
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(1.65rem, 3.1vw, 2.85rem)',
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: '0.01em',
            color: '#f4f4f4',
          }}
        >
          «È una tale{' '}
          <span style={{ color: '#e0b868', fontWeight: 600 }}>
            confusione di cose e d&apos;avanzi di cose
          </span>{' '}
          da far impazzire il disgraziato che ne dovesse far l&apos;inventario.»
        </blockquote>

        <div
          style={{
            marginTop: '1.9rem',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.78rem',
            fontWeight: 300,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(244, 244, 244, 0.45)',
          }}
        >
          — inventario interrotto —
        </div>
      </div>
    ),
  },

  // --- SCENA 4.5: PIANO PRIMO PIANO ESTREMO — FRAMMENTI GIGANTI VELOCI ---
  {
    id: 34,
    type: 'text',
    scrollTimes: [0.35, 0.40, 0.52, 0.56],
    x: ['0vw', '0vw', '2vw', '3vw'],
    y: ['50vh', '12vh', '-78vh', '-108vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 39,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '160vh',
      pointerEvents: 'none',
    },
    customStyle: {
      width: '100%',
      height: '100%',
      filter: 'blur(2.2px)',
      willChange: 'transform',
    },
    content: (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          fontFamily: "'Playfair Display', serif",
          fontStyle: 'italic',
          fontSize: 'clamp(3.2rem, 7.2vw, 6.8rem)',
          fontWeight: 600,
          color: 'rgba(244, 244, 244, 0.08)',
          whiteSpace: 'nowrap',
          textShadow: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: '22vh', left: '-4vw' }}>n. 418 — avanzi</div>
        <div style={{ position: 'absolute', top: '68vh', right: '-3vw', color: 'rgba(224, 184, 104, 0.09)' }}>illeggibile</div>
        <div style={{ position: 'absolute', top: '118vh', left: '12vw' }}>senza nome</div>
      </div>
    ),
  },
];

export const scena3Congelata: ElementConfig[] = [
  // --- SCENA 3: SALE DAL BASSO CON LINEA BIANCA DI SEPARAZIONE ---
  {
    id: 12,
    type: 'image',
    src: '/immagini/Scena3.jpg',
    scrollTimes: [0.67, 0.77, 0.90, 1.40],
    x: ['0vw', '0vw', '0vw', '-35vw'],
    y: ['100vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 0],
    zIndex: 25,
    position: {
      top: 0,
      left: 0,
    },
    width: '100vw',
    customStyle: {
      height: '100vh',
      objectFit: 'cover',
      borderTop: '2px solid rgba(255, 255, 255, 1)',
      boxSizing: 'border-box',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      willChange: 'transform',
    },
  },

  // --- SCENA 3: TESTO IN ALTO A SINISTRA ---
  {
    id: 13,
    type: 'text',
    scrollTimes: [0.78, 0.83, 0.90, 1.40],
    x: ['0vw', '0vw', '0vw', '-60vw'],
    y: ['8vh', '0vh', '0vh', '0vh'],
    opacity: [0, 1, 1, 0],
    zIndex: 26,
    position: {
      top: '14vh',
      left: '8vw',
      width: 'clamp(300px, 42vw, 600px)',
      textAlign: 'left',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.15rem, 1.7vw, 1.5rem)',
          fontWeight: 300,
          lineHeight: 1.45,
          letterSpacing: '0.02em',
          color: '#f4f4f4',
          textShadow: '0 4px 18px rgba(0, 0, 0, 0.9)',
          borderLeft: '3px solid #e0b868',
          paddingLeft: '1.2rem',
        }}
      >
        La tradizione del{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          riuso
        </span>{' '}
        al Balôn era una necessità quotidiana
      </p>
    ),
  },

  // --- SCENA 3: IMMAGINE RITAGLIATA GRANDE CHE ENTRA DAL BORDO DESTRO ---
  {
    id: 14,
    type: 'image',
    src: '/immagini/ritaglioScena3.png',
    scrollTimes: [0.78, 0.85, 0.90, 1.40],
    x: ['100vw', '0vw', '0vw', '-60vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 0],
    zIndex: 26,
    position: {
      bottom: 0,
      right: 0,
    },
    width: '90vw',
    customStyle: {
      maxWidth: 'none',
      height: 'auto',
      objectFit: 'contain',
      filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
      willChange: 'transform',
    },
  },

  // --- SCENA 3: SECONDA IMMAGINE RITAGLIATA CHE ENTRA DA SINISTRA ---
  {
    id: 15,
    type: 'image',
    src: '/immagini/ritaglioScena3v2.png',
    scrollTimes: [0.78, 0.85, 0.90, 1.40],
    x: ['-100vw', '0vw', '0vw', '-60vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 0],
    zIndex: 27,
    position: {
      bottom: 0,
      left: '-15vh',
    },
    width: '70vw',
    customStyle: {
      maxWidth: 'none',
      height: 'auto',
      objectFit: 'contain',
      filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
      willChange: 'transform',
    },
  },
];

export const scena5Congelata: ElementConfig[] = [
  // --- SCENA 5: FOTO CHE SCORRE IN PARALLASSE DIETRO ALLA COLONNA ---
  {
    id: 18,
    type: 'image',
    src: '/immagini/Scena5.jpg',
    scrollTimes: [0.225, 0.35, 0.45, 0.50],
    x: ['100vw', '0vw', '0vw', '0vw'],
    y: ['0vh', '0vh', '0vh', '0vh'],
    opacity: [1, 1, 1, 1],
    scale: [1.08, 1.08, 1, 1],
    zIndex: 29,
    position: {
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      transformOrigin: 'left center',
    },
    width: '100vw',
    customStyle: {
      width: '100vw',
      height: '100vh',
      maxWidth: 'none',
      objectFit: 'cover',
      objectPosition: 'center 80%',
      filter: 'brightness(0.65) contrast(0.9) saturate(0.8)',
      willChange: 'transform',
    },
  },

  // --- SCENA 5: BANCHETTO LIVELLO 1 (GAMBE E CASSETTE — SALE VELOCE DAL BASSO) ---
  {
    id: 19,
    type: 'text',
    scrollTimes: [0.33, 0.35, 0.375, 0.48],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['18vh', '0vh', '0vh', '-3vh'],
    opacity: [0, 1, 1, 1],
    zIndex: 29,
    position: banchettoPosition,
    content: (
      <svg viewBox="0 0 520 400" width="100%" style={{ display: 'block' }}>
        <g fill={hollowFill} stroke={hollowStroke} strokeWidth={hollowStrokeWidth}>
          <rect x="75" y="245" width="16" height="135" />
          <rect x="429" y="245" width="16" height="135" />
          <rect x="91" y="340" width="338" height="12" />
          <rect x="120" y="286" width="98" height="54" />
          <line x1="120" y1="304" x2="218" y2="304" />
          <line x1="120" y1="322" x2="218" y2="322" />
          <rect x="315" y="302" width="76" height="38" />
          <line x1="315" y1="321" x2="391" y2="321" />
        </g>
      </svg>
    ),
  },

  // --- SCENA 5: BANCHETTO LIVELLO 2 (PIANO E TELO — ENTRA VELOCE DA SINISTRA) ---
  {
    id: 20,
    type: 'text',
    scrollTimes: [0.337, 0.357, 0.375, 0.48],
    x: ['-14vw', '0vw', '0vw', '0vw'],
    y: ['0vh', '0vh', '0vh', '-3vh'],
    opacity: [0, 1, 1, 1],
    zIndex: 29,
    position: banchettoPosition,
    content: (
      <svg viewBox="0 0 520 400" width="100%" style={{ display: 'block' }}>
        <g stroke={hollowStroke} strokeWidth={hollowStrokeWidth}>
          <rect x="35" y="225" width="450" height="20" fill={hollowFillStrong} />
          <rect x="52" y="245" width="104" height="30" fill={hollowFill} />
          <rect x="156" y="245" width="104" height="30" fill={hollowFillStrong} />
          <rect x="260" y="245" width="104" height="30" fill={hollowFill} />
          <rect x="364" y="245" width="104" height="30" fill={hollowFillStrong} />
        </g>
      </svg>
    ),
  },

  // --- SCENA 5: BANCHETTO LIVELLO 3 (PALI E TENDONE — SCENDE VELOCE DALL'ALTO) ---
  {
    id: 21,
    type: 'text',
    scrollTimes: [0.344, 0.364, 0.375, 0.48],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['-18vh', '0vh', '0vh', '-3vh'],
    opacity: [0, 1, 1, 1],
    zIndex: 29,
    position: banchettoPosition,
    content: (
      <svg viewBox="0 0 520 400" width="100%" style={{ display: 'block' }}>
        <g stroke={hollowStroke} strokeWidth={hollowStrokeWidth}>
          <rect x="58" y="102" width="10" height="123" fill={hollowFill} />
          <rect x="452" y="102" width="10" height="123" fill={hollowFill} />
          <polygon points="70,45 146,45 119,102 25,102" fill={hollowFillStrong} />
          <polygon points="146,45 222,45 213,102 119,102" fill={hollowFill} />
          <polygon points="222,45 298,45 307,102 213,102" fill={hollowFillStrong} />
          <polygon points="298,45 374,45 401,102 307,102" fill={hollowFill} />
          <polygon points="374,45 450,45 495,102 401,102" fill={hollowFillStrong} />
          <rect x="25" y="102" width="94" height="16" fill={hollowFillStrong} />
          <rect x="119" y="102" width="94" height="16" fill={hollowFill} />
          <rect x="213" y="102" width="94" height="16" fill={hollowFillStrong} />
          <rect x="307" y="102" width="94" height="16" fill={hollowFill} />
          <rect x="401" y="102" width="94" height="16" fill={hollowFillStrong} />
        </g>
      </svg>
    ),
  },

  // --- SCENA 5: BANCHETTO LIVELLO 4 (OGGETTI SOPRA IL BANCO — CADONO VELOCI) ---
  {
    id: 22,
    type: 'text',
    scrollTimes: [0.352, 0.37, 0.375, 0.48],
    x: ['0vw', '0vw', '0vw', '0vw'],
    y: ['-10vh', '0vh', '0vh', '-3vh'],
    opacity: [0, 1, 1, 1],
    zIndex: 29,
    position: banchettoPosition,
    content: (
      <svg viewBox="0 0 520 400" width="100%" style={{ display: 'block' }}>
        <g fill={hollowFillStrong} stroke={hollowStroke} strokeWidth={hollowStrokeWidth}>
          {/* Pila di libri */}
          <rect x="82" y="213" width="66" height="12" />
          <rect x="88" y="201" width="56" height="12" />
          <rect x="85" y="191" width="48" height="10" />

          {/* Lampada vintage */}
          <rect x="174" y="217" width="32" height="8" />
          <rect x="187" y="177" width="6" height="40" />
          <polygon points="172,145 208,145 218,177 162,177" />

          {/* Quadro / specchio */}
          <rect x="238" y="148" width="68" height="77" fill={hollowFill} />
          <rect x="247" y="157" width="50" height="59" fill="rgba(255,255,255,0.03)" />
          <line x1="254" y1="205" x2="275" y2="165" strokeOpacity="0.45" />
          <line x1="268" y1="208" x2="288" y2="173" strokeOpacity="0.45" />

          {/* Vaso antico */}
          <polygon points="334,225 354,225 362,196 350,174 350,160 338,160 338,174 326,196" />
          <rect x="334" y="155" width="20" height="5" />

          {/* Orologio da tavolo */}
          <polygon points="396,225 420,225 415,214 401,214" />
          <circle cx="408" cy="188" r="26" />
          <circle cx="408" cy="188" r="19" fill="none" strokeOpacity="0.5" />
          <line x1="408" y1="188" x2="408" y2="174" />
          <line x1="408" y1="188" x2="420" y2="188" />
        </g>
      </svg>
    ),
  },

  // --- SCENA 5: FRASE INTRODUTTIVA (A DESTRA) ---
  {
    id: 23,
    type: 'text',
    scrollTimes: [0.335, 0.355, 0.48],
    x: ['5vw', '0vw', '-1vw'],
    y: ['5vh', '0vh', '-3vh'],
    opacity: [0, 1, 1],
    zIndex: 29,
    position: {
      top: '21vh',
      right: '7vw',
      width: 'clamp(260px, 40vw, 540px)',
      textAlign: 'right',
    },
    content: (
      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(1.05rem, 1.5vw, 1.35rem)',
          fontWeight: 300,
          lineHeight: 1.5,
          letterSpacing: '0.03em',
          color: '#f4f4f4',
          borderRight: '3px solid #e0b868',
          paddingRight: '1.1rem',
          margin: 0,
        }}
      >
        Ad oggi durante il{' '}
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#e0b868',
          }}
        >
          Gran Balôn
        </span>{' '}
        troviamo:
      </p>
    ),
  },

  // --- SCENA 5: DATO 1 ("OLTRE 300 BANCHI" — A DESTRA) ---
  {
    id: 24,
    type: 'text',
    scrollTimes: [0.345, 0.365, 0.48],
    x: ['5vw', '0vw', '-1vw'],
    y: ['6vh', '0vh', '-3vh'],
    opacity: [0, 1, 1],
    zIndex: 29,
    position: {
      top: '35vh',
      right: '7vw',
      width: 'clamp(260px, 40vw, 540px)',
      textAlign: 'right',
    },
    content: (
      <div>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(0.85rem, 1.15vw, 1rem)',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#e0b868',
            marginBottom: '0.2rem',
          }}
        >
          Oltre
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'flex-end',
            gap: '0.8rem',
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(3.2rem, 6.2vw, 5.8rem)',
              fontWeight: 300,
              letterSpacing: '0.04em',
              color: '#ffffff',
            }}
          >
            300
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)',
              fontWeight: 400,
              color: '#f4f4f4',
            }}
          >
            banchi
          </span>
        </div>
      </div>
    ),
  },

  // --- SCENA 5: DATO 2 ("E 50 NEGOZI" — A DESTRA) ---
  {
    id: 25,
    type: 'text',
    scrollTimes: [0.355, 0.375, 0.48],
    x: ['5vw', '0vw', '-1vw'],
    y: ['7vh', '0vh', '-3vh'],
    opacity: [0, 1, 1],
    zIndex: 29,
    position: {
      top: '57vh',
      right: '7vw',
      width: 'clamp(260px, 40vw, 540px)',
      textAlign: 'right',
    },
    content: (
      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.3)',
          paddingTop: '1.1rem',
          display: 'inline-block',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'flex-end',
            gap: '0.7rem',
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.4rem, 2.2vw, 2rem)',
              fontWeight: 400,
              color: 'rgba(244, 244, 244, 0.8)',
            }}
          >
            e
          </span>
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(3.2rem, 6.2vw, 5.8rem)',
              fontWeight: 300,
              letterSpacing: '0.04em',
              color: '#ffffff',
            }}
          >
            50
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)',
              fontWeight: 400,
              color: '#e0b868',
            }}
          >
            negozi
          </span>
        </div>
      </div>
    ),
  },
];

// Fattore di scala: 4 = le scene di rawStoryData occupano 1/4 dello scroll (da 0 a 0.25)
const DIVISORE_ATTO_1 = 4;

export const storyData: ElementConfig[] = [
  ...rawStoryData.map((item) => ({
    ...item,
    scrollTimes: item.scrollTimes.map((t) => t / DIVISORE_ATTO_1),
  })),
  ...atto2Data,
];