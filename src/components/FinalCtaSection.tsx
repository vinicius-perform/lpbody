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
          "linear-gradient(135deg, #2B0705 0%, #5A0F0A 50%, #110909 100%)",
      }}
    >
      {/* Iluminação radial discreta */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[130px]"
        style={{ background: "radial-gradient(circle, #B3251C 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[780px] px-4 sm:px-6 text-center">
        <span className="inline-block rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F0DFDC]">
          Programa Paciente Modelo
        </span>

        <h2
          id="final-cta-heading"
          className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-white"
        >
          {finalCta.title}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base sm:text-[17px] leading-[1.65] text-[#E6DAD5]">
          {finalCta.text}
        </p>

        <div className="mt-8 flex justify-center">
          <CtaScrollButton label={finalCta.button} variant="light" />
        </div>
      </div>
    </section>
  );
}
