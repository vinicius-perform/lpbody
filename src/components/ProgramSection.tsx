import React from "react";
import Image from "next/image";
import { LANDING_CONTENT } from "@/data/landing-content";
import { CheckIcon } from "./Icons";
import { CtaScrollButton } from "./CtaScrollButton";

export function ProgramSection() {
  const { aboutProgram } = LANDING_CONTENT;

  return (
    <section
      id="sobre-o-programa"
      aria-labelledby="program-heading"
      className="bg-offwhite pb-16 sm:pb-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-espresso text-white shadow-[0_30px_70px_-24px_rgba(17,9,9,0.5)]">
          {/* Brilho sutil em bordô */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full opacity-40 blur-[100px]"
            style={{ background: "radial-gradient(circle, #5A0F0A 0%, transparent 70%)" }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Metade esquerda: Fotografia real/editorial do ambiente */}
            <div className="relative min-h-[290px] sm:min-h-[380px] lg:min-h-[540px]">
              <Image
                src={aboutProgram.image}
                alt={aboutProgram.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso/60"
                aria-hidden="true"
              />
            </div>

            {/* Metade direita: Comunicação institucional do programa */}
            <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E5B8B3]">
                Sobre o programa
              </span>

              <h2
                id="program-heading"
                className="mt-3 text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-[1.18] tracking-[-0.02em] text-white"
              >
                {aboutProgram.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-[1.7] text-[#D5CCC7]">
                {aboutProgram.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-t border-white/10 pt-6">
                {aboutProgram.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy text-white">
                      <CheckIcon className="w-3 h-3" />
                    </span>
                    <span className="text-[13.5px] font-medium leading-snug text-[#F0EAE6]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <CtaScrollButton label={aboutProgram.cta} variant="primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
