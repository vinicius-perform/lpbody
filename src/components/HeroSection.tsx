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
      {/* Imagem de ambientação editorial prioritária para LCP, sem comprometer legibilidade */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src={hero.backgroundImage}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="object-cover object-right opacity-45 sm:opacity-55"
        />
        {/* Gradiente escuro bordô/marrom garantindo contraste elevado para o texto e formulário */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(17,9,9,0.96) 0%, rgba(17,9,9,0.88) 48%, rgba(90,15,10,0.66) 100%)",
          }}
        />
        <div
          className="absolute -top-32 left-1/4 h-[440px] w-[440px] rounded-full opacity-35 blur-[110px]"
          style={{ background: "radial-gradient(circle, #5A0F0A 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16">
        {/* Grid responsivo: no mobile exibe Headline + Subheadline -> Formulário -> Benefícios; no desktop 55% esquerda / 45% direita */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-x-12 lg:gap-y-8 lg:items-start">
          {/* Bloco superior esquerdo (Logo, Selo, Headline, Subheadline) */}
          <div className="order-1 lg:col-start-1 lg:row-start-1 lg:pt-2">
            <div className="mb-5 sm:mb-7">
              <BrandLogo variant="light" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-burgundy/45 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F0DFDC]">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-4 sm:mt-5 text-[30px] leading-[1.12] sm:text-[42px] lg:text-[48px] font-semibold tracking-[-0.025em] text-white"
            >
              {hero.headline}
            </h1>

            <p className="mt-3.5 sm:mt-5 max-w-xl text-[15px] sm:text-[17px] leading-[1.6] text-[#D5CCC7]">
              {hero.subheadline}
            </p>
          </div>

          {/* Coluna direita no desktop / imediatamente após headline no mobile: Formulário */}
          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <QualificationForm />
          </div>

          {/* Lista de benefícios: abaixo da subheadline no desktop, após formulário no mobile para manter o form na primeira dobra */}
          <div className="order-3 lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:pt-6">
              {hero.benefits.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS];
                return (
                  <li key={benefit.id} className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/12 bg-burgundy/40 text-[#F2D9D5]">
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#EDE6E2]">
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
