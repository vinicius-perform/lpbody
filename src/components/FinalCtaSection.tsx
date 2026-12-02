import React from "react";
import { LANDING_CONTENT } from "@/data/landing-content";
import { CtaScrollButton } from "./CtaScrollButton";

export function FinalCtaSection() {
  const { finalCta } = LANDING_CONTENT;

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden py-20 sm:py-28 text-white"
      style={{
        background:
          "linear-gradient(135deg, #060B18 0%, #152855 50%, #050811 100%)",
      }}
    >
      {/* Iluminação radial safira */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[135px]"
        style={{ background: "radial-gradient(circle, #3860B8 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[780px] px-4 sm:px-6 text-center">
        <span className="inline-block rounded-full border border-[#8AB0FF]/25 bg-[#1A3063]/45 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#DCE7FF]">
          Seleção aberta • Paciente Modelo
        </span>

        <h2
          id="final-cta-heading"
          className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[48px] font-medium leading-[1.1] tracking-[-0.015em] text-white"
        >
          {finalCta.title}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base sm:text-[17px] leading-[1.65] text-[#CBD6EC]">
          {finalCta.text}
        </p>

        <div className="mt-8 flex justify-center">
          <CtaScrollButton label={finalCta.button} variant="light" />
        </div>
      </div>
    </section>
  );
}
