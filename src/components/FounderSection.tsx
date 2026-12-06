import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Copy, Flame, MessageCircle } from 'lucide-react';
import { FOUNDER_STATS, OFFICIAL_CONTACTS, PAYMENT_METHODS } from '../data/gameData';
import { AnimatedCounter } from './AnimatedCounter';
import { MagneticWrap } from './MagneticWrap';
import { useSoundFx } from '../utils/sfx';

interface FounderSectionProps {
  onOpenTerms: () => void;
  onDownloadClick: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FounderSection: React.FC<FounderSectionProps> = ({
  onOpenTerms,
  onDownloadClick,
}) => {
  const [showReserveForm, setShowReserveForm] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<(typeof PAYMENT_METHODS)[number]>('Pago Móvil');
  const [reservedCode, setReservedCode] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const { playSfx } = useSoundFx();

  const fillFraction = FOUNDER_STATS.claimedSlots / FOUNDER_STATS.totalSlots;
  const nextMemberNumber = String(FOUNDER_STATS.claimedSlots + 1).padStart(3, '0');

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerContact.trim()) return;
    playSfx('success');
    setReservedCode(`IMP-F${nextMemberNumber}`);
  };

  const buildFounderWhatsappUrl = () => {
    const text = reservedCode
      ? `Hola, quiero activar la Edición Fundador Vitalicio de Imposter ($9.80 USD).\nCódigo: ${reservedCode}\nNombre: ${buyerName.trim()}\nContacto: ${buyerContact.trim()}\nMétodo de pago: ${paymentMethod}\nCupo estimado: #${nextMemberNumber} de 100`
      : `Hola, quiero activar mi cupo (#${nextMemberNumber}) de la Edición Fundador Vitalicio de Imposter ($9.80 USD) vía Pago Móvil o Binance.`;
    return `${OFFICIAL_CONTACTS.founderWhatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleCopyReservation = () => {
    const summary = [
      `Solicitud Edición Fundador Vitalicio de Imposter ($9.80 USD)`,
      `Código provisional: ${reservedCode}`,
      `Nombre: ${buyerName.trim()}`,
      `Contacto: ${buyerContact.trim()}`,
      `Método de pago: ${paymentMethod}`,
      `Cupo estimado: #${nextMemberNumber} de 100 (Etapa 1)`,
    ].join('\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    playSfx('success');
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <section id="fundador" className="border-b border-slate-800/80 bg-[#060D1A] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wide text-amber-400">
            Oferta de lanzamiento · Etapa 1
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            Empieza gratis o asegura tu pase vitalicio antes de que cierre la primera etapa
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Un solo pago único de <span className="font-semibold text-slate-100">$9.80 USD</span> desbloquea el modo PRO para siempre, elimina cualquier elemento promocional y te otorga beneficios irrepetibles de miembro fundador.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Plan Gratuito — Entrada sin fricción */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-8 lg:col-span-5 transition-colors duration-200 hover:border-slate-700"
          >
            <div>
              <p className="text-xs font-semibold text-slate-400">Para empezar hoy</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-50">
                Acceso Gratuito (Android APK)
              </h3>

              <div className="mt-5 flex items-baseline gap-2 border-b border-slate-800/80 pb-5">
                <span className="font-mono text-3xl font-bold text-slate-50 tabular-nums">
                  $0
                </span>
                <span className="text-xs text-slate-400">Sin registro · Descarga directa</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>Pass &amp; Play para 3 a 6 jugadores y Modo Cómplice / Caos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>Salas Online (código de 4 letras) y Código QR incluidos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>3 Categorías Base (150 palabras: Comida, Lugares, Animales)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>Prueba Gratuita VIP de 1 Ronda Completa</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>Cero anuncios intrusivos (solo franja de patrocinio sutil)</span>
                </li>
              </ul>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playSfx('tick');
                onDownloadClick();
              }}
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-slate-700 bg-[#060D1A] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-400 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Descargar APK gratis
            </motion.button>
          </motion.div>

          {/* Edición Fundador Vitalicio — Oferta principal */}
          <motion.div
            data-lightning-target="founder"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-2xl border border-amber-400/60 bg-[#0B1528] p-6 sm:p-8 lg:col-span-7 transition-colors duration-200 hover:border-amber-400"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-amber-400">
                  Recomendado · Cupos #001 al #100
                </p>
                <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                  Pago único · Sin suscripción
                </span>
              </div>

              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-slate-50">
                Edición Fundador Vitalicio (Party Pass PRO)
              </h3>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-4xl font-bold text-amber-400 tabular-nums">
                    $9.80 USD
                  </span>
                  <span className="text-xs text-slate-400">Acceso perpetuo</span>
                </div>
                <span className="text-xs font-medium text-slate-300">
                  Pagos: {PAYMENT_METHODS.join(' · ')}
                </span>
              </div>

              {/* Barra de escasez real / contador con animación compositor scaleX */}
              <div className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4">
                <div className="flex items-start gap-2.5">
                  <Flame className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <p className="text-xs font-semibold leading-snug text-amber-200">
                    ¡Cupos limitados!{' '}
                    <span className="font-mono text-amber-400 tabular-nums">
                      <AnimatedCounter value={FOUNDER_STATS.claimedSlots} duration={0.7} /> de {FOUNDER_STATS.totalSlots}
                    </span>{' '}
                    Miembros Fundadores ya se unieron. Solo quedan{' '}
                    <span className="font-mono text-slate-100 tabular-nums">
                      <AnimatedCounter
                        value={FOUNDER_STATS.totalSlots - FOUNDER_STATS.claimedSlots}
                        duration={0.7}
                      />
                    </span>{' '}
                    en esta primera etapa.
                  </p>
                </div>

                <div
                  className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800"
                  role="progressbar"
                  aria-valuenow={FOUNDER_STATS.claimedSlots}
                  aria-valuemin={0}
                  aria-valuemax={FOUNDER_STATS.totalSlots}
                  aria-label="Cupos ocupados de Miembros Fundadores"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: fillFraction }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                    className="h-full w-full origin-left rounded-full bg-amber-400"
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-50">Hasta 15 jugadores y +610 palabras:</strong>{' '}
                    todas las 12 categorías (incluye Criollo VE, Cine, Geek, Deportes y más).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-50">Fiesta +18 y Roles PRO:</strong>{' '}
                    60 palabras con PIN de 4 dígitos, Pista Camaleón, El Bufón y Eventos Relámpago.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-50">100% libre de patrocinio:</strong>{' '}
                    oculta automáticamente incluso la franja sutil de patrocinio interno.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-50">Seguimiento directo de licencia:</strong>{' '}
                    número único (#001 al #100) con acompañamiento del fundador para mantener tu acceso permanente aunque cambies de celular.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-slate-50">5 Pases Fiesta de 24h + Rol VIP Discord:</strong>{' '}
                    comparte sesiones PRO completas con tus amigos.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-4">
              <AnimatePresence mode="wait">
                {!showReserveForm ? (
                  <MagneticWrap key="open-form-btn" strength={5} className="w-full">
                    <motion.button
                      type="button"
                      data-lightning-target="cta"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      onClick={() => {
                        playSfx('spark');
                        setShowReserveForm(true);
                      }}
                      className="cta-sheen-btn group flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition-colors duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      <span>Reservar mi Edición Fundador (#{nextMemberNumber}) — $9.80 USD</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </motion.button>
                  </MagneticWrap>
                ) : (
                  <motion.div
                    key="reserve-form-box"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="rounded-xl border border-slate-700 bg-[#060D1A] p-5"
                  >
                    {!reservedCode ? (
                      <form onSubmit={handleReserveSubmit} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-amber-400">
                            Reservar cupo #{nextMemberNumber} · $9.80 USD
                          </p>
                          <button
                            type="button"
                            onClick={() => setShowReserveForm(false)}
                            className="text-xs text-slate-400 hover:text-slate-200"
                          >
                            Cerrar
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            required
                            value={buyerName}
                            onChange={(e) => setBuyerName(e.target.value)}
                            placeholder="Tu nombre o alias"
                            aria-label="Tu nombre o alias"
                            className="rounded-lg border border-slate-800 bg-[#0B1528] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none"
                          />
                          <input
                            type="text"
                            required
                            value={buyerContact}
                            onChange={(e) => setBuyerContact(e.target.value)}
                            placeholder="WhatsApp, correo o Discord"
                            aria-label="WhatsApp, correo o Discord"
                            className="rounded-lg border border-slate-800 bg-[#0B1528] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-xs text-slate-400">Método de pago:</span>
                          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1528] p-1">
                            {PAYMENT_METHODS.map((method) => {
                              const active = paymentMethod === method;
                              return (
                                <button
                                  key={method}
                                  type="button"
                                  onClick={() => {
                                    playSfx('tick');
                                    setPaymentMethod(method);
                                  }}
                                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                    active
                                      ? 'bg-amber-400 text-slate-950'
                                      : 'text-slate-300 hover:text-amber-300'
                                  }`}
                                >
                                  {method}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <motion.button
                          type="submit"
                          whileTap={{ scale: 0.985 }}
                          className="inline-flex w-full items-center justify-center rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300"
                        >
                          Generar ficha de reserva Fundador
                        </motion.button>
                      </form>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-emerald-300">
                            Reserva generada · Código {reservedCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setReservedCode(null);
                              setShowReserveForm(false);
                            }}
                            className="text-slate-400 hover:text-slate-200"
                          >
                            Listo
                          </button>
                        </div>
                        <p className="leading-relaxed text-slate-300">
                          Envía tu ficha directo al WhatsApp oficial del fundador para completar el pago y activar tu licencia vitalicia <span className="font-mono text-amber-400">#{nextMemberNumber}</span>.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={buildFounderWhatsappUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playSfx('success')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-bold text-slate-950 transition-colors hover:bg-emerald-400"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Enviar por WhatsApp ({OFFICIAL_CONTACTS.founderPhoneDisplay})</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyReservation}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1528] px-3.5 py-2 font-semibold text-slate-100 transition-colors hover:border-amber-400 hover:text-amber-400"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>
                              {copiedSummary ? 'Ficha copiada' : 'Copiar ficha'}
                            </span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <a
                  href={buildFounderWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('tick')}
                  className="inline-flex items-center gap-1.5 font-medium text-emerald-300 transition-colors hover:text-emerald-200 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Pase Fundador: {OFFICIAL_CONTACTS.founderPhoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tick');
                    onOpenTerms();
                  }}
                  className="font-medium text-amber-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
                >
                  Leer Términos y Condiciones
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contacto directo del equipo oficial */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:grid-cols-2 sm:p-8">
          <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-amber-400">Activación Pase Fundador</p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-50">
                {OFFICIAL_CONTACTS.founderName}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Atención directa para activar la Edición Fundador ($9.80 USD) vía Pago Móvil o Binance y hacer seguimiento permanente a tu licencia aunque cambies de celular.
              </p>
            </div>
            <a
              href={buildFounderWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSfx('spark')}
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Fundador ({OFFICIAL_CONTACTS.founderPhoneDisplay})</span>
            </a>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <div>
              <p className="text-xs font-semibold text-amber-400">Patrocinios y Alianzas</p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-50">
                {OFFICIAL_CONTACTS.marketingName}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Contacto oficial para marcas aliadas, creadores de contenido y espacios de patrocinio interno dentro del juego ({OFFICIAL_CONTACTS.marketingPhoneDisplay}).
              </p>
            </div>
            <a
              href={`${OFFICIAL_CONTACTS.marketingWhatsappUrl}?text=${encodeURIComponent(
                'Hola, quiero hablar con nuestra especialista en marketing sobre alianzas o patrocinios internos en Imposter.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSfx('tick')}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-700 bg-[#060D1A] px-4 py-2.5 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Habla con nuestra especialista en marketing</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
