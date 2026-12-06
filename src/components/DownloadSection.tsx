import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ChevronDown, Globe, Smartphone } from 'lucide-react';
import { ANDROID_DOWNLOAD, ANDROID_FAQ_ITEMS, ANDROID_INSTALL_STEPS } from '../data/gameData';
import { MagneticWrap } from './MagneticWrap';
import { useSoundFx } from '../utils/sfx';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const DownloadSection: React.FC = () => {
  const [openedDrive, setOpenedDrive] = useState(false);
  const [showPwaNote, setShowPwaNote] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>('lifetime');
  const { playSfx } = useSoundFx();

  return (
    <section id="descarga" className="border-b border-slate-800/80 bg-[#071021] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Lanzamiento oficial para Android
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                Descarga Imposter v2.1.0
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
                Lleva la aplicación nativa para Android en tu bolsillo para cualquier viaje, reunión o sobremesa. Ligera, sin anuncios intrusivos de terceros y lista para partidas presenciales u online.
              </p>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <p className="text-xs font-semibold text-slate-400">
                Novedades de la versión 2.1.0
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {ANDROID_DOWNLOAD.notes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-amber-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-8 lg:col-span-6 transition-colors duration-200 hover:border-slate-700"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <p className="text-xs text-slate-400">Plataforma compatible</p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-50">
                    {ANDROID_DOWNLOAD.label}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                  v{ANDROID_DOWNLOAD.version}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <p className="text-xs text-slate-400">Archivo de instalación</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-slate-100">
                      {ANDROID_DOWNLOAD.packageName}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-300 tabular-nums">
                    {ANDROID_DOWNLOAD.size}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400">Sistema operativo</p>
                    <p className="mt-1 font-medium text-slate-200">
                      Android 8.0 o superior
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Experiencia</p>
                    <p className="mt-1 font-medium text-emerald-300">
                      Sin anuncios intrusivos
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <MagneticWrap strength={5} className="w-full">
                <motion.a
                  data-lightning-target="cta"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  href={ANDROID_DOWNLOAD.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    playSfx('success');
                    setOpenedDrive(true);
                  }}
                  className="cta-sheen-btn flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition-colors duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span>{ANDROID_DOWNLOAD.ctaLabel}</span>
                </motion.a>
              </MagneticWrap>

              <p className="text-center text-xs font-medium text-slate-400">
                {ANDROID_DOWNLOAD.requirement}
              </p>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tick');
                    setShowPwaNote((prev) => !prev);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-[#071021] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>O juega directamente en el navegador (Web App)</span>
                </button>
              </div>

              <AnimatePresence>
                {showPwaNote && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="rounded-lg border border-slate-800 bg-[#071021] px-4 py-3 text-left text-xs text-slate-300"
                  >
                    <p className="font-semibold text-slate-100">
                      Acceso Web App (PWA) — Próximo lanzamiento
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-400">
                      Estamos ultimando la versión web para jugar desde cualquier navegador sin instalar el APK. Por ahora puedes descargar la app oficial para Android arriba y empezar en segundos.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {openedDrive && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/20 px-3.5 py-2.5 text-xs text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Enlace de descarga abierto en Google Drive. Sigue los 3 pasos de instalación debajo.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Guía de instalación + FAQ en diseño compacto */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-slate-800/80 pb-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Smartphone className="h-4 w-4" />
                <span>Guía de instalación directa</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-50">
                ¿Cómo instalar Imposter en tu Android?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Al descargar el APK fuera de Google Play, Android solicita una confirmación estándar de seguridad. Sigue estos 3 pasos:
              </p>
            </div>

            <div className="mt-5 divide-y divide-slate-800/80">
              {ANDROID_INSTALL_STEPS.map((item) => (
                <div key={item.step} className="flex gap-4 py-4 first:pt-1 last:pb-0">
                  <span className="mt-0.5 font-mono text-sm font-semibold text-amber-400 tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-100">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="border-b border-slate-800/80 pb-5">
              <p className="text-xs font-semibold text-amber-400">Dudas frecuentes</p>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-50">
                Preguntas rápidas
              </h3>
            </div>

            <div className="mt-2 divide-y divide-slate-800/80">
              {ANDROID_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-4 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        playSfx('tick');
                        setOpenFaqId(isOpen ? '' : item.id);
                      }}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
                    >
                      <span className="font-display text-sm font-bold text-slate-100 transition-colors hover:text-amber-300">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="mt-2 text-xs leading-relaxed text-slate-300"
                        >
                          {item.answer}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
