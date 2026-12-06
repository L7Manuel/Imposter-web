import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { FOUNDER_TERMS_CLAUSES } from '../data/gameData';

interface TermsPageProps {
  onBackHome: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onBackHome }) => {
  return (
    <section className="min-h-[calc(100vh-145px)] bg-[#060D1A] py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </button>

        <header className="mt-8 border-b border-slate-800/80 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-400">
            <span>Documentación legal oficial</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400">Última actualización: Diciembre de 2026</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            Términos y Condiciones — Edición Fundador Vitalicio de Imposter
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Al adquirir la Edición Fundador Vitalicio ($9.80 USD) de Imposter, usted adquiere una licencia de acceso perpetuo al modo PRO y sus beneficios asociados, sujeta a los siguientes términos de servicio:
          </p>
        </header>

        <div className="divide-y divide-slate-800/80">
          {FOUNDER_TERMS_CLAUSES.map((clause) => (
            <article key={clause.number} className="py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                  {clause.number}.
                </span>
                <h2 className="font-display text-lg font-bold text-slate-50">
                  {clause.title}
                </h2>
              </div>
              <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-300">
                {clause.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0B1528] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-400 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a la página principal</span>
          </button>
        </div>
      </div>
    </section>
  );
};
