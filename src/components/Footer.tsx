import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useSoundFx } from '../utils/sfx';

interface FooterProps {
  onNavigateSection: (sectionId?: string) => void;
  onOpenAdvertising: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenAdvertising,
  onOpenTerms,
}) => {
  const { soundEnabled, toggleSound, playSfx } = useSoundFx();

  return (
    <footer className="bg-[#071021] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onNavigateSection();
            }}
            className="font-display text-base font-extrabold tracking-tight text-slate-100 hover:text-amber-400 transition-colors"
          >
            Imposter
          </button>
          <p className="mt-1 text-xs text-slate-400">
            Party Game de Deducción Social · Android v2.1.0
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400" aria-label="Pie de página">
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onNavigateSection('modos');
            }}
            className="transition-colors hover:text-amber-400"
          >
            Modos
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onNavigateSection('reglas');
            }}
            className="transition-colors hover:text-amber-400"
          >
            Reglas
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onNavigateSection('descarga');
            }}
            className="transition-colors hover:text-amber-400"
          >
            Descarga APK
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onNavigateSection('fundador');
            }}
            className="transition-colors hover:text-amber-400"
          >
            Edición Fundador
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onOpenAdvertising();
            }}
            className="transition-colors hover:text-amber-400"
          >
            Publicidad
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tick');
              onOpenTerms();
            }}
            className="transition-colors hover:text-amber-400"
          >
            Términos y Condiciones
          </button>
        </nav>

        <div className="flex items-center gap-4">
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
            <span>{soundEnabled ? 'Sonido: ON' : 'Sonido: OFF'}</span>
          </button>

          <p className="font-mono text-xs text-slate-500 tabular-nums">
            © 2026 Imposter
          </p>
        </div>
      </div>
    </footer>
  );
};
