import React from "react";
import { LANDING_CONTENT } from "@/data/landing-content";
import {
  AwardCheckIcon,
  ClipboardIcon,
  MessageIcon,
  SearchEvalIcon,
} from "./Icons";

const STEP_ICONS = [
  ClipboardIcon,
  MessageIcon,
  SearchEvalIcon,
  AwardCheckIcon,
];

export function SelectionSteps() {
  const { howItWorks } = LANDING_CONTENT;

  return (
    <section
      id="como-funciona"
      aria-labelledby="steps-heading"
      className="relative overflow-hidden bg-espresso py-16 sm:py-24 text-white"
    >
      {/* Iluminação sutil em azul safira */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[620px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #2A498E 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8AB0FF]">
            Processo de seleção
          </span>
          <h2
            id="steps-heading"
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] text-white"
          >
            {howItWorks.title}
          </h2>
        </div>

        <div className="mt-12 sm:mt-14">
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {howItWorks.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? ClipboardIcon;
              return (
                <li
                  key={step.number}
                  className="relative flex flex-col rounded-2xl border border-[#8AB0FF]/18 bg-gradient-to-b from-[#111C38]/75 to-[#080E1D]/90 p-6 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 hover:border-[#8AB0FF]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#8AB0FF]/30 bg-[#1B3166]/70 text-[#B8D0FF] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-serif text-4xl font-medium tracking-tight text-[#8AB0FF]/30">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">
                    Etapa {step.number} — {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8D2E6]">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
