import React, { useRef, useEffect } from 'react';
import { motion, useTransform, useMotionValueEvent, MotionValue } from 'framer-motion';
import type { ElementConfig } from '../data/storyData';

interface Props {
  item: ElementConfig;
  scrollYProgress: MotionValue<number>;
  audioEnabled?: boolean;
}

export const ParallaxItem: React.FC<Props> = ({
  item,
  scrollYProgress,
  audioEnabled = false,
}) => {
  const y = useTransform(scrollYProgress, item.scrollTimes, item.y);
  const x = useTransform(scrollYProgress, item.scrollTimes, item.x);
  const opacity = useTransform(scrollYProgress, item.scrollTimes, item.opacity);
  const scale = useTransform(
    scrollYProgress,
    item.scrollTimes,
    item.scale || item.scrollTimes.map(() => 1)
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const isActiveRef = useRef(false);

  const updateVideo = (latest: number) => {
    const video = videoRef.current;
    if (item.type !== 'video' || !video) return;

    const start = item.scrollTimes[0];
    const end = item.scrollTimes[item.scrollTimes.length - 1];
    const span = end - start;

    if (latest >= start && latest <= end && span > 0) {
      const justEntered = !isActiveRef.current;
      if (justEntered) {
        isActiveRef.current = true;
        if (video.readyState >= 1) {
          video.currentTime = 0; // Riparte sempre dallo zero ogni volta che appare
        }
      }

      // Fade-in nel primo 20%, volume pieno al centro, fade-out nell'ultimo 20%
      const progress = (latest - start) / span;
      let vol = 1;
      if (progress < 0.2) vol = progress / 0.2;
      else if (progress > 0.8) vol = (1 - progress) / 0.2;

      video.muted = !audioEnabled;
      video.volume = audioEnabled ? Math.max(0, Math.min(1, vol)) : 0;

      if (justEntered || (video.paused && !video.ended)) {
        video.play().catch(() => {
          // Paracadute: se il browser blocca l'audio, avvia comunque il video muto
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    } else {
      // Appena esce dallo schermo si ferma e si riavvolge a 0
      if (isActiveRef.current || !video.paused) {
        isActiveRef.current = false;
        video.pause();
        if (video.readyState >= 1) {
          video.currentTime = 0;
        }
      }
      video.volume = 0;
    }
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    updateVideo(latest);
  });

  useEffect(() => {
    updateVideo(scrollYProgress.get());
  }, [audioEnabled]);

  return (
    <motion.div
      className="layer"
      style={{
        position: 'absolute',
        y,
        x,
        opacity,
        scale,
        zIndex: item.zIndex,
        ...item.position,
      }}
    >
      {item.type === 'text' && (
        <div style={{ ...item.customStyle, textShadow: '2px 2px 10px rgba(0,0,0,0.8)' }}>
          {item.content}
        </div>
      )}

      {item.type === 'image' && (
        <img
          src={item.src}
          alt="Archivio Balon"
          style={{
            display: 'block',
            width: item.width || '30vw',
            filter: 'drop-shadow(5px 5px 15px rgba(0,0,0,0.8))',
            ...item.customStyle,
          }}
        />
      )}

      {item.type === 'video' && (
        <video
          ref={videoRef}
          src={item.src}
          muted={!audioEnabled}
          loop
          playsInline
          onCanPlay={() => updateVideo(scrollYProgress.get())}
          style={{
            display: 'block',
            width: item.width || '40vw',
            boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
            ...item.customStyle,
          }}
        />
      )}
    </motion.div>
  );
};