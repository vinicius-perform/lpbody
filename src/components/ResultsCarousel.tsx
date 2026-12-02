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
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
              Prova visual
            </span>
            <h2
              id="results-heading"
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] text-ink"
            >
              {results.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {results.subtitle}
            </p>
          </div>

          {/* Controles do carrossel no mobile */}
          <div className="flex items-center gap-3 self-start sm:hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Resultado anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy cursor-pointer"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop e Tablet: Galeria limpa 2x2 com as 4 fotos em 1476x1100 */}
        <div className="mt-10 hidden sm:grid sm:grid-cols-2 gap-5 lg:gap-6">
          {results.cases.map((item, idx) => (
            <div
              key={item.id}
              className="relative aspect-[1476/1100] w-full overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_18px_45px_-24px_rgba(17,9,9,0.18)]"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt || `Resultado ${idx + 1} — Antes e Depois`}
                  width={1476}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  quality={82}
                  sizes="(max-width: 1280px) 48vw, 580px"
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
          ))}
        </div>

        {/* Mobile: Carrossel com gestos touch em proporção 1476x1100 */}
        <div className="mt-8 sm:hidden">
          <div
            className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_18px_45px_-24px_rgba(17,9,9,0.18)]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {results.cases.map((item, idx) => (
                <div
                  key={item.id}
                  className="relative aspect-[1476/1100] w-full shrink-0 bg-white"
                  aria-roledescription="slide"
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.imageAlt || `Resultado ${idx + 1} — Antes e Depois`}
                      width={1476}
                      height={1100}
                      loading="lazy"
                      decoding="async"
                      quality={82}
                      sizes="92vw"
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {results.cases.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ver foto ${idx + 1}`}
                aria-current={idx === activeIndex}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? "w-7 bg-burgundy" : "w-2 bg-ink/20"
                }`}
              />
            ))}
          </div>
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
