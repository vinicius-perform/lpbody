import React from "react";
import Image from "next/image";
import { LANDING_CONTENT } from "@/data/landing-content";
import { BrandLogo } from "./BrandLogo";
import { QualificationForm } from "./QualificationForm";
import { ShieldCheckIcon, SparkleIcon, UserCheckIcon } from "./Icons";

const BENEFIT_ICONS = {
  conditions: SparkleIcon,
  evaluation: UserCheckIcon,
  followup: ShieldCheckIcon,
} as const;

export function HeroSection() {
  const { hero } = LANDING_CONTENT;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-espresso text-white"
    >
      {/* Imagem de ambientação editorial prioritária para LCP */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src={hero.backgroundImage}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="object-cover object-right opacity-55 sm:opacity-65"
        />
        {/* Gradiente obsidian noturno + safira garantindo contraste elevado */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(5,8,17,0.96) 0%, rgba(7,12,26,0.88) 48%, rgba(28,51,104,0.48) 100%)",
          }}
        />
        {/* Brilho radial azul safira */}
        <div
          className="absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full opacity-40 blur-[120px]"
          style={{ background: "radial-gradient(circle, #2B4B96 0%, transparent 70%)" }}
        />
        {/* Arco luminoso sutil no estilo da assinatura visual Bodyincision */}
        <svg
          className="absolute -left-24 -bottom-24 h-[520px] w-[520px] opacity-35"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle
            cx="220"
            cy="280"
            r="230"
            stroke="url(#hero-arc-grad)"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="hero-arc-grad" x1="0" y1="500" x2="450" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8AB0FF" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="#3B63BA" stopOpacity="0.25" />
              <stop offset="1" stopColor="#050811" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16">
        {/* Grid responsivo: no mobile Headline + Subheadline -> Formulário -> Benefícios; no desktop 55% / 45% */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-x-12 lg:gap-y-8 lg:items-start">
          {/* Bloco superior esquerdo */}
          <div className="order-1 lg:col-start-1 lg:row-start-1 lg:pt-2">
            <div className="mb-5 sm:mb-7">
              <BrandLogo variant="light" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#8AB0FF]/25 bg-[#192D5C]/45 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DCE7FF] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8AB0FF]" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-4 sm:mt-5 font-serif text-[34px] leading-[1.08] sm:text-[46px] lg:text-[52px] font-medium tracking-[-0.015em] text-white"
            >
              {hero.headline}
            </h1>

            {/* Linha especular luminosa inspirada na identidade visual */}
            <div className="relative my-4 sm:my-5 h-px max-w-md bg-gradient-to-r from-[#8AB0FF]/55 via-[#8AB0FF]/20 to-transparent" aria-hidden="true">
              <span className="absolute -top-[2px] left-14 h-[5px] w-[5px] rounded-full bg-white shadow-[0_0_12px_3px_rgba(138,176,255,0.9)]" />
            </div>

            <p className="max-w-xl text-[15px] sm:text-[17px] leading-[1.65] text-[#C8D2E6]">
              {hero.subheadline}
            </p>
          </div>

          {/* Coluna direita no desktop / imediatamente após headline no mobile: Formulário */}
          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <QualificationForm />
          </div>

          {/* Lista de benefícios */}
          <div className="order-3 lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="grid grid-cols-1 gap-3 border-t border-[#8AB0FF]/15 pt-5 sm:pt-6">
              {hero.benefits.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS];
                return (
                  <li key={benefit.id} className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8AB0FF]/25 bg-[#15254A]/65 text-[#B4CEFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      <Icon className="w-[17px] h-[17px]" />
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#E6ECF8]">
                      {benefit.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
