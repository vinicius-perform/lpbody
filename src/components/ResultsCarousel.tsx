"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { LANDING_CONTENT } from "@/data/landing-content";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";
import { CtaScrollButton } from "./CtaScrollButton";

export function ResultsCarousel() {
  const { results } = LANDING_CONTENT;
  const total = results.cases.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="resultados"
      aria-labelledby="results-heading"
      className="bg-offwhite py-16 sm:py-24 text-ink"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
              Prova visual
            </span>
            <h2
              id="results-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ink"
            >
              {results.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {results.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Resultado anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy cursor-pointer"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <span className="min-w-[48px] text-center text-xs font-semibold tracking-[0.15em] text-ink-muted">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo resultado"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport do carrossel com transições suaves e suporte a gestos no mobile */}
        <div
          className="mt-10 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_20px_50px_-24px_rgba(17,9,9,0.16)]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {results.cases.map((item) => (
              <article
                key={item.id}
                className="w-full shrink-0 p-5 sm:p-8 lg:p-10"
                aria-roledescription="slide"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-10">
                  {/* Par padronizado Antes e Depois */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    {/* Quadro ANTES */}
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-ink/10 bg-[#EFEAE2]">
                      {item.beforeImage ? (
                        <Image
                          src={item.beforeImage}
                          alt={item.beforeAlt || `${item.procedureLabel} — Antes`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 46vw, 340px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                          <div className="mb-3 h-10 w-10 rounded-full border border-ink/15 bg-white/70 flex items-center justify-center text-[11px] font-semibold tracking-widest text-ink-muted">
                            A
                          </div>
                          <p className="text-xs sm:text-sm font-medium text-ink">
                            Fotografia clínica autorizada
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-ink-subtle">
                            Espaço reservado para registro real de pré-tratamento
                          </p>
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-espresso/85 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-white backdrop-blur-sm">
                        Antes
                      </span>
                    </div>

                    {/* Quadro DEPOIS */}
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-burgundy/20 bg-[#EAE2DA]">
                      {item.afterImage ? (
                        <Image
                          src={item.afterImage}
                          alt={item.afterAlt || `${item.procedureLabel} — Depois`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 46vw, 340px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                          <div className="mb-3 h-10 w-10 rounded-full border border-burgundy/20 bg-burgundy/10 flex items-center justify-center text-[11px] font-semibold tracking-widest text-burgundy">
                            D
                          </div>
                          <p className="text-xs sm:text-sm font-medium text-ink">
                            Fotografia clínica autorizada
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-ink-subtle">
                            Espaço reservado para registro real de evolução
                          </p>
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-burgundy px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
                        Depois
                      </span>
                    </div>
                  </div>

                  {/* Descrição breve do caso */}
                  <div className="flex flex-col justify-between space-y-5">
                    <div>
                      <span className="inline-block rounded-full border border-burgundy/20 bg-burgundy/[0.06] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-burgundy">
                        {item.procedureLabel}
                      </span>
                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink">
                        {item.description}
                      </p>
                    </div>

                    <div className="border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink-subtle">
                      Material exibido exclusivamente mediante autorização formal da paciente, sem edições que distorçam o resultado observado.
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Indicadores de página */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {results.cases.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ver caso ${idx + 1}`}
              aria-current={idx === activeIndex}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? "w-8 bg-burgundy" : "w-2 bg-ink/20 hover:bg-ink/35"
              }`}
            />
          ))}
        </div>

        {/* Aviso discreto e CTA */}
        <div className="mt-8 flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-xs sm:text-[13px] leading-relaxed text-ink-subtle">
            {results.disclaimer}
          </p>
          <CtaScrollButton label={results.cta} variant="primary" />
        </div>
      </div>
    </section>
  );
}
