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
      {/* Ambientação obsidian noturno + iluminação azul safira */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(38,67,133,0.34) 0%, rgba(11,18,34,0.6) 45%, rgba(5,8,17,1) 100%)",
          }}
        />
        {/* Brilho radial azul safira */}
        <div
          className="absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full opacity-35 blur-[120px]"
          style={{ background: "radial-gradient(circle, #2B4B96 0%, transparent 70%)" }}
        />
        {/* Arco luminoso sutil no estilo da assinatura visual Bodyincision */}
        <svg
          className="absolute -left-24 -bottom-24 h-[520px] w-[520px] opacity-40"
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
            <linearGradient
              id="hero-arc-grad"
              x1="0"
              y1="500"
              x2="450"
              y2="50"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#8AB0FF" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="#3B63BA" stopOpacity="0.25" />
              <stop offset="1" stopColor="#050811" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-12 sm:pb-16 lg:py-16">
        {/* Grid responsivo: no mobile textos -> formulário -> imagem oficial -> tópicos; no desktop 55% / 45% */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-x-12 lg:gap-y-7 lg:items-start">
          {/* Bloco superior esquerdo */}
          <div className="order-1 text-center lg:text-left lg:col-start-1 lg:row-start-1 lg:pt-2">
            {/* Logo exibida somente no desktop */}
            <div className="hidden lg:flex mb-7 justify-start">
              <BrandLogo variant="light" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#8AB0FF]/35 bg-[#081024]/80 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6EEFF] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8AB0FF]" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 sm:mt-7 font-serif text-[34px] leading-[1.08] sm:text-[46px] lg:text-[52px] font-medium tracking-[-0.015em] text-white"
            >
              {hero.headline}
            </h1>

            {/* Linha especular luminosa centralizada no mobile */}
            <div
              className="relative mx-auto lg:mx-0 my-4 sm:my-5 h-px max-w-xs sm:max-w-md bg-gradient-to-r from-transparent via-[#8AB0FF]/75 to-transparent lg:from-[#8AB0FF]/55 lg:via-[#8AB0FF]/20 lg:to-transparent"
              aria-hidden="true"
            >
              <span className="absolute -top-[2px] left-1/2 -translate-x-1/2 lg:left-14 lg:translate-x-0 h-[5px] w-[5px] rounded-full bg-white shadow-[0_0_12px_3px_rgba(138,176,255,0.95)]" />
            </div>

            <p className="mx-auto lg:mx-0 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.65] text-[#D8E2F5] lg:text-[#C8D2E6]">
              {hero.subheadline}
            </p>
          </div>

          {/* Coluna direita no desktop / imediatamente após a subheadline no mobile: Formulário */}
          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:sticky lg:top-8">
            <QualificationForm />
          </div>

          {/* Imagem oficial da Hero (entre o formulário e os tópicos no mobile; abaixo dos tópicos no desktop), vívida e sem overlay */}
          <div className="order-3 lg:col-start-1 lg:row-start-3">
            <div className="relative aspect-[1454/1082] w-full lg:max-w-[500px] overflow-hidden rounded-2xl border border-[#8AB0FF]/20 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              <Image
                src={hero.mobileBackgroundImage}
                alt={hero.backgroundAlt}
                width={1454}
                height={1082}
                priority
                fetchPriority="high"
                quality={82}
                sizes="(max-width: 1024px) 92vw, 500px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Lista de benefícios */}
          <div className="order-4 lg:col-start-1 lg:row-start-2 lg:self-start">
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
