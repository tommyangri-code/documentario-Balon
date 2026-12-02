import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ScrollVideoProps {
  src: string;
  className?: string;
}

export const ScrollVideo: React.FC<ScrollVideoProps> = ({ src, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Avvia il video quando almeno il 50% è visibile nello schermo
        if (entry.isIntersecting) {
          videoRef.current?.play();
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 1 }}
      className={className}
    >
      {/* ATTENZIONE: muted e playsInline sono OBBLIGATORI per far funzionare l'autoplay nei browser moderni senza il click dell'utente */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        className="w-full max-w-3xl rounded-lg shadow-2xl object-cover"
        style={{ width: '100%', maxWidth: '800px' }}
      />
    </motion.div>
  );
};