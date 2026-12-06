import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  CATEGORY_CATALOG,
  CLEAN_EXPERIENCE_PILLARS,
  GAME_MODES,
  GAME_USE_CASES,
  OFFICIAL_CONTACTS,
  RULE_STEPS,
  SPECIAL_ROLES,
} from '../data/gameData';
import { useSoundFx } from '../utils/sfx';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.36, delay, ease: EASE_OUT_EXPO }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords(null)}
      className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-8 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-slate-700 ${className}`}
    >
      {/* Pointer-follow ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(250, 204, 21, 0.08), transparent 65%)`
            : undefined,
        }}
      />
      <div className="relative flex h-full flex-col justify-between">{children}</div>
    </motion.article>
  );
};

interface FeaturesAndRulesProps {
  onOpenAdvertising: () => void;
}

export const FeaturesAndRules: React.FC<FeaturesAndRulesProps> = ({
  onOpenAdvertising,
}) => {
  const { playSfx } = useSoundFx();

  return (
    <>
      {/* Modos de Juego — Asymmetric Bento Grid */}
      <section id="modos" className="border-b border-slate-800/80 bg-[#071021] py-14 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Modos y tecnología de juego
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Pensado para jugar en la misma mesa o a distancia
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {GAME_MODES.map((mode, index) => (
              <SpotlightCard
                key={mode.number}
                delay={index * 0.05}
                className={mode.spanTwo ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {mode.number}.
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-50 transition-colors duration-200 group-hover:text-amber-300">
                    {mode.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {mode.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-slate-800/80 pt-4 text-xs font-medium text-slate-400">
                  {mode.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>

          {/* Catálogo Oficial y Roles Especiales (lectura rápida) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="mt-14 grid grid-cols-1 gap-10 border-t border-slate-800/80 pt-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Catálogo oficial curado
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-50">
                12 categorías y +610 palabras
              </h3>

              <div className="mt-6 space-y-6">
                <div className="border-b border-slate-800/80 pb-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-slate-100">
                      {CATEGORY_CATALOG.freeTitle}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {CATEGORY_CATALOG.freeDetail}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">
                    {CATEGORY_CATALOG.freeList.join(' · ')}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-amber-300">
                      {CATEGORY_CATALOG.proTitle}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {CATEGORY_CATALOG.proDetail}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {CATEGORY_CATALOG.proList.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Dinámicas y giros de partida
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-50">
                Roles especiales y minijuegos
              </h3>

              <div className="mt-5 divide-y divide-slate-800/80">
                {SPECIAL_ROLES.map((role) => (
                  <div key={role.name} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-sm font-bold text-slate-100">
                        {role.name}
                      </h4>
                      <span className="font-mono text-xs text-amber-400">
                        {role.tier}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {role.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experiencia Limpia y Sistema de Patrocinio Interno */}
          <div className="mt-14 border-t border-slate-800/80 pt-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-amber-400">
                  Experiencia limpia y patrocinio interno
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
                  Respeto total por tu tiempo y la diversión del grupo
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Cero publicidad invasiva de terceros: el ritmo de cada partida se mantiene limpio de principio a fin.
                </p>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Sin ventanas emergentes · Estética ciber-arcade
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-8 md:grid-cols-3">
              {CLEAN_EXPERIENCE_PILLARS.map((pillar, index) => (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.34, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                  className="flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                      {pillar.number}.
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-50">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-4 text-xs font-medium text-slate-500">
                    {pillar.tag}
                  </p>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0B1528] p-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-semibold text-amber-400">
                  Marcas aliadas y creadores
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  ¿Quieres anunciar tu marca o colaborar dentro de Imposter?
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tick');
                    onOpenAdvertising();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-300 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span>Ver espacios de publicidad</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={`${OFFICIAL_CONTACTS.marketingWhatsappUrl}?text=${encodeURIComponent(
                    'Hola, quiero hablar con la especialista en marketing sobre alianzas o patrocinios internos en Imposter.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('tick')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#060D1A] px-4 py-2.5 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Habla con nuestra especialista en marketing</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo se juega — Editorial 4-Step Flow + Ideal para cada reunión */}
      <section id="reglas" className="border-b border-slate-800/80 bg-[#060D1A] py-14 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Reglas rápidas
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                Cuatro pasos para empezar en menos de un minuto
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Rondas de 3 a 5 minutos · Cero preparación previa
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RULE_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.34, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1528] p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-amber-400/40"
              >
                <div>
                  <span className="inline-block font-mono text-2xl font-semibold text-amber-400 tabular-nums transition-transform duration-200 group-hover:scale-105">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 border-t border-slate-800/80 pt-10">
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Ideal para cualquier ocasión
            </p>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
              {GAME_USE_CASES.map((item) => (
                <div key={item.number}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                      {item.number}.
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-100">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
