import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { FOUNDER_STATS } from '../data/gameData';
import { CipherText } from './CipherText';
import { MagneticWrap } from './MagneticWrap';
import { AnimatedCounter } from './AnimatedCounter';
import { useSoundFx } from '../utils/sfx';

interface HeroSectionProps {
  onFounderClick: () => void;
  onDownloadClick: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onFounderClick,
  onDownloadClick,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { soundEnabled, toggleSound, playSfx } = useSoundFx();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 84]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#060D1A]"
    >
      {/* Subtle cyber-grid + warm amber ambient radial backdrop with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_20%,#000_25%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: glowY, opacity: glowOpacity }}
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[560px] -translate-x-1/2 rounded-full bg-amber-400/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-400"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span>Party Game Cyber-Arcade de Deducción Social</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">3 a 15 jugadores</span>
              <span aria-hidden="true">·</span>
              <span>Android v2.1.0</span>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-slate-400 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{soundEnabled ? 'Sonido inmersivo: Activo' : 'Activar sonido'}</span>
            </button>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="mt-6 font-display font-extrabold tracking-tight text-slate-50"
            style={{
              fontSize: 'clamp(2.5rem, 4.6vw, 4.15rem)',
              lineHeight: 1.06,
              textWrap: 'balance',
            }}
          >
            Convierte cualquier reunión en una partida que{' '}
            <CipherText text="nadie olvidará" className="text-amber-400" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Cero sobremesas apagadas y cero anuncios cada dos minutos. En Imposter v2.1.0, los agentes protegen el secreto y el impostor improvisa bajo presión para no ser descubierto.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <MagneticWrap strength={6}>
              <motion.button
                type="button"
                data-lightning-target="cta"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSfx('spark');
                  onFounderClick();
                }}
                className="cta-sheen-btn group inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 shadow-lg shadow-amber-400/20 transition-colors duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D1A]"
              >
                <span>Asegurar Edición Fundador — $9.80 USD</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.button>
            </MagneticWrap>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playSfx('tick');
                onDownloadClick();
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:text-amber-400 hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              <span>Descargar APK gratis</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.38, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="mt-4 text-xs font-medium text-slate-400"
          >
            Etapa 1 limitada a{' '}
            <span className="font-mono text-amber-400 tabular-nums">
              {FOUNDER_STATS.totalSlots}
            </span>{' '}
            fundadores ·{' '}
            <span className="font-mono text-slate-200 tabular-nums">
              <AnimatedCounter value={FOUNDER_STATS.claimedSlots} duration={0.65} /> de {FOUNDER_STATS.totalSlots}
            </span>{' '}
            cupos reservados · Pago único
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="mt-16 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-8 md:grid-cols-3"
        >
          <div className="transition-colors duration-200 hover:text-slate-200">
            <p className="font-display text-base font-bold text-slate-50">
              12 Categorías y <AnimatedCounter value={610} prefix="+" duration={0.7} /> Palabras
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              3 categorías base gratis y 9 exclusivas PRO con Criollo VE y Fiesta +18 con PIN.
            </p>
          </div>
          <div className="transition-colors duration-200 hover:text-slate-200">
            <p className="font-display text-base font-bold text-slate-50">
              Pass &amp; Play y Salas Online
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Un solo teléfono en mesa o sala privada con código de 4 letras y QR en tiempo real.
            </p>
          </div>
          <div className="transition-colors duration-200 hover:text-slate-200">
            <p className="font-display text-base font-bold text-slate-50">
              Prueba VIP y 0% patrocinio PRO
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Incluye 1 ronda VIP gratis y elimina toda franja promocional con Party Pass PRO.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
