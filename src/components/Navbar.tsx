import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { useSoundFx } from '../utils/sfx';

interface NavbarProps {
  activeView?: 'home' | 'terms' | 'advertising';
  onNavigateSection: (sectionId?: string) => void;
  onOpenAdvertising: () => void;
  onDownloadClick: () => void;
}

const NAV_LINKS = [
  { id: 'modos', label: 'Modos' },
  { id: 'reglas', label: 'Reglas' },
  { id: 'descarga', label: 'Descarga' },
  { id: 'fundador', label: 'Fundador' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView = 'home',
  onNavigateSection,
  onOpenAdvertising,
  onDownloadClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { soundEnabled, toggleSound, playSfx } = useSoundFx();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (sectionId?: string) => {
    playSfx('tick');
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const handleAdvertisingClick = () => {
    playSfx('tick');
    setMobileMenuOpen(false);
    onOpenAdvertising();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060D1A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={() => handleNavClick()}
          className="font-display text-xl font-extrabold tracking-tight text-slate-50 whitespace-nowrap shrink-0 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          Imposter
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-amber-400 hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleAdvertisingClick}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-amber-400 hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
              activeView === 'advertising'
                ? 'text-amber-400 underline underline-offset-8'
                : ''
            }`}
          >
            Publicidad
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
            title={soundEnabled ? 'Sonido activo (clic para silenciar)' : 'Activar sonido de la página'}
            className={`inline-flex items-center justify-center rounded-lg border p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              soundEnabled
                ? 'border-amber-400/40 bg-amber-400/10 text-amber-400 hover:bg-amber-400/20'
                : 'border-slate-800 bg-[#0B1528] text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <motion.button
            type="button"
            data-lightning-target="cta"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              playSfx('spark');
              setMobileMenuOpen(false);
              onDownloadClick();
            }}
            className="cta-sheen-btn hidden sm:inline-flex items-center justify-center rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D1A]"
          >
            Edición Fundador
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-800 bg-[#0B1528] p-2.5 text-slate-200 transition-colors hover:border-slate-700 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator (compositor scaleX) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-amber-400/80"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-800/80 bg-[#060D1A] px-6 py-4 md:hidden"
          >
            <nav className="flex flex-col items-start gap-2 text-sm font-medium text-slate-300" aria-label="Navegación móvil">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="w-full py-2 text-left transition-colors hover:text-amber-400"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleAdvertisingClick}
                className={`w-full py-2 text-left transition-colors hover:text-amber-400 ${
                  activeView === 'advertising' ? 'text-amber-400 font-semibold' : ''
                }`}
              >
                Publicidad
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('spark');
                  setMobileMenuOpen(false);
                  onDownloadClick();
                }}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300"
              >
                Edición Fundador
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
