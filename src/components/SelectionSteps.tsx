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
      className="bg-white py-16 sm:py-24 text-ink"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
            Processo de seleção
          </span>
          <h2
            id="steps-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ink"
          >
            {howItWorks.title}
          </h2>
        </div>

        <div className="relative mt-12 sm:mt-14">
          {/* Linha conectora horizontal no desktop */}
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-px bg-gradient-to-r from-burgundy/15 via-burgundy/35 to-burgundy/15 lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {howItWorks.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? ClipboardIcon;
              return (
                <li
                  key={step.number}
                  className="relative flex flex-col rounded-2xl border border-ink/10 bg-offwhite/65 p-6 sm:p-7 transition-colors hover:border-burgundy/25 hover:bg-offwhite"
                >
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-burgundy/20 bg-white text-burgundy shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-serif text-4xl font-medium tracking-tight text-burgundy/30">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    Etapa {step.number} — {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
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
