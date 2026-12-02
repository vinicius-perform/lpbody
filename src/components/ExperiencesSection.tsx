"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { LANDING_CONTENT } from "@/data/landing-content";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "./Icons";
import { CtaScrollButton } from "./CtaScrollButton";

export function ExperiencesSection() {
  const { experiences } = LANDING_CONTENT;
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleMobileScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 1;
    const next = Math.round(el.scrollLeft / (cardWidth + 16));
    setMobileIndex(Math.min(Math.max(next, 0), experiences.videos.length - 1));
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 300;
    el.scrollTo({ left: idx * (cardWidth + 16), behavior: "smooth" });
    setMobileIndex(idx);
  };

  return (
    <section
      id="experiencias"
      aria-labelledby="experiences-heading"
      className="relative overflow-hidden bg-espresso py-16 sm:py-24 text-white"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, #5A0F0A 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E5B8B3]">
            Experiências
          </span>
          <h2
            id="experiences-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white"
          >
            {experiences.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D5CCC7]">
            {experiences.subtitle}
          </p>
        </div>

        {/* 3 vídeos verticais 9:16 — lado a lado no desktop, carrossel horizontal no mobile */}
        <div
          ref={trackRef}
          onScroll={handleMobileScroll}
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {experiences.videos.map((video, idx) => {
            const isActivated = activePlayerId === video.id;

            return (
              <article
                key={video.id}
                className="w-[78vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#231111] to-[#110909] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
                  {isActivated && video.videoUrl ? (
                    <video
                      src={video.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      {video.posterImage ? (
                        <Image
                          src={video.posterImage}
                          alt={video.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 78vw, 380px"
                          className="object-cover"
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "radial-gradient(circle at 50% 25%, rgba(90,15,10,0.55) 0%, rgba(17,9,9,0.95) 75%)",
                          }}
                        />
                      )}

                      <div
                        className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/25 to-transparent"
                        aria-hidden="true"
                      />

                      {/* Conteúdo do card e gatilho sob demanda */}
                      <div className="relative flex h-full flex-col justify-between p-6">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#EDE4DF]">
                            {video.category}
                          </span>
                          <span className="text-xs font-medium text-[#A89A94]">
                            0{idx + 1}
                          </span>
                        </div>

                        <div className="my-auto flex flex-col items-center text-center">
                          <button
                            type="button"
                            onClick={() => setActivePlayerId(video.id)}
                            aria-label={`Reproduzir ${video.title}`}
                            className="group flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-burgundy/80 text-white shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-crimson cursor-pointer"
                          >
                            <PlayIcon className="w-6 h-6 ml-0.5" />
                          </button>

                          {isActivated && !video.videoUrl && (
                            <p className="mt-4 rounded-lg border border-white/15 bg-black/50 px-3.5 py-2 text-xs leading-relaxed text-[#E2D9D4]">
                              Vídeo autorizado pendente de vinculação na configuração de mídia.
                            </p>
                          )}
                        </div>

                        <div>
                          <h3 className="text-base font-semibold tracking-tight text-white">
                            {video.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#C7BBB5]">
                            {video.description}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Controles do carrossel no mobile */}
        <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollToSlide(Math.max(0, mobileIndex - 1))}
            aria-label="Vídeo anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:text-white"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            {experiences.videos.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Ir para vídeo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === mobileIndex ? "w-6 bg-crimson" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              scrollToSlide(Math.min(experiences.videos.length - 1, mobileIndex + 1))
            }
            aria-label="Próximo vídeo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:text-white"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 flex justify-center">
          <CtaScrollButton label={experiences.cta} variant="primary" />
        </div>
      </div>
    </section>
  );
}
