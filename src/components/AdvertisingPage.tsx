import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Copy, MessageCircle } from 'lucide-react';
import {
  ADVERTISING_ADVANTAGES,
  ADVERTISING_FORMAT_OPTIONS,
  ADVERTISING_FORMATS,
  OFFICIAL_CONTACTS,
} from '../data/gameData';
import { MagneticWrap } from './MagneticWrap';
import { useSoundFx } from '../utils/sfx';

interface AdvertisingPageProps {
  onBackHome: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AdvertisingPage: React.FC<AdvertisingPageProps> = ({ onBackHome }) => {
  const [brandName, setBrandName] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<
    (typeof ADVERTISING_FORMAT_OPTIONS)[number]
  >('Franja de Patrocinio Interno');
  const [campaignNote, setCampaignNote] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);
  const { playSfx } = useSoundFx();

  const buildMarketingWhatsappUrl = () => {
    const brand = brandName.trim() || 'mi marca';
    const note = campaignNote.trim()
      ? `\nDetalle: ${campaignNote.trim()}`
      : '';
    const text = `Hola, quiero hablar con nuestra especialista en marketing sobre publicidad en Imposter.\nMarca / Proyecto: ${brand}\nFormato de interés: ${selectedFormat}${note}`;
    return `${OFFICIAL_CONTACTS.marketingWhatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleCopyBrief = () => {
    const summary = [
      `Solicitud de Publicidad en Imposter`,
      `Marca / Proyecto: ${brandName.trim() || 'Por definir'}`,
      `Formato: ${selectedFormat}`,
      `Detalle: ${campaignNote.trim() || 'Consulta de tarifas y disponibilidad'}`,
      `Contacto Marketing: ${OFFICIAL_CONTACTS.marketingPhoneDisplay}`,
    ].join('\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    playSfx('success');
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 2500);
  };

  return (
    <section className="relative overflow-hidden bg-[#060D1A] py-14 lg:py-20">
      <div
        aria-hidden="true"
        className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_30%_15%,#000_20%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <button
          type="button"
          onClick={() => {
            playSfx('tick');
            onBackHome();
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </button>

        {/* Hero de Publicidad */}
        <header className="mt-8 border-b border-slate-800/80 pb-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-400">
              <span>Publicidad y Patrocinio Interno</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">Marcas aliadas y creadores</span>
            </div>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-slate-50"
              style={{
                fontSize: 'clamp(2.15rem, 4vw, 3.5rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Conecta tu marca con grupos reales jugando en el mismo momento
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Imposter elimina los anuncios invasivos de terceros para dar paso a un sistema curado de patrocinio interno. Tu marca aparece en un entorno limpio, sin saturación y con atención genuina de grupos de 3 a 15 personas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <MagneticWrap strength={5}>
                <motion.a
                  data-lightning-target="cta"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  href={buildMarketingWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('spark')}
                  className="cta-sheen-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 shadow-lg shadow-amber-400/20 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Habla con nuestra especialista en marketing</span>
                </motion.a>
              </MagneticWrap>

              <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                WhatsApp directo: {OFFICIAL_CONTACTS.marketingPhoneDisplay}
              </span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-8 md:grid-cols-3">
            {ADVERTISING_ADVANTAGES.map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-base font-bold text-slate-50">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Formatos disponibles */}
        <div className="border-b border-slate-800/80 py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Espacios disponibles
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
              Formatos diseñados para destacar sin interrumpir
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ADVERTISING_FORMATS.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.34, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                className={`flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1528] p-6 sm:p-7 transition-colors hover:border-slate-700 ${
                  item.spanTwo ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {item.number}.
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-800/80 pt-4 text-xs font-medium text-slate-400">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Brief rápido directo a la especialista en marketing */}
        <div className="pt-14">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-amber-400/40 bg-[#0B1528] p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-amber-400">
                  Atención personalizada para marcas
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-50">
                  Prepara tu campaña con nuestra especialista en marketing
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Cuéntanos sobre tu marca, negocio o comunidad y te enviamos disponibilidad de espacios, formatos y opciones de patrocinio adaptadas a tu presupuesto.
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
                <p className="font-semibold text-slate-200">
                  {OFFICIAL_CONTACTS.marketingName}
                </p>
                <p className="mt-1 font-mono text-emerald-300 tabular-nums">
                  WhatsApp: {OFFICIAL_CONTACTS.marketingPhoneDisplay}
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-slate-800 bg-[#060D1A] p-5 sm:p-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ad-brand-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Marca, empresa o creador
                  </label>
                  <input
                    id="ad-brand-name"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Ej. Café Central, Tienda Geek..."
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0B1528] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ad-format-select"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Formato de interés
                  </label>
                  <select
                    id="ad-format-select"
                    value={selectedFormat}
                    onChange={(e) => {
                      playSfx('tick');
                      setSelectedFormat(
                        e.target.value as (typeof ADVERTISING_FORMAT_OPTIONS)[number]
                      );
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0B1528] px-3 py-2 text-xs text-slate-100 transition-colors focus:border-amber-400 focus:outline-none"
                  >
                    {ADVERTISING_FORMAT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="ad-campaign-note"
                  className="block text-xs font-medium text-slate-300"
                >
                  ¿Qué quieres promocionar? (opcional)
                </label>
                <textarea
                  id="ad-campaign-note"
                  rows={3}
                  value={campaignNote}
                  onChange={(e) => setCampaignNote(e.target.value)}
                  placeholder="Cuéntanos brevemente tu objetivo, ciudad o fecha estimada..."
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0B1528] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  data-lightning-target="cta"
                  href={buildMarketingWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('success')}
                  className="cta-sheen-btn inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Habla con nuestra especialista en marketing</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B1528] px-4 py-3 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-amber-400 hover:text-amber-400"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedBrief ? 'Brief copiado' : 'Copiar resumen'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
