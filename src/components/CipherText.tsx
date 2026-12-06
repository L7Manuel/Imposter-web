import React, { useEffect, useState } from 'react';

interface CipherTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&';

export const CipherText: React.FC<CipherTextProps> = ({
  text,
  className = '',
  durationMs = 420,
}) => {
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRendered(text);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ') {
          next += ' ';
        } else if (i < lockedCount || progress >= 1) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setRendered(next);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setRendered(text);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [text, durationMs]);

  return (
    <span aria-label={text} className={className}>
      <span aria-hidden="true">{rendered}</span>
    </span>
  );
};
