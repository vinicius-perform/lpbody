"use client";

import React, { useState } from "react";
import { LANDING_CONTENT } from "@/data/landing-content";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion() {
  const { faq } = LANDING_CONTENT;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-24 text-ink"
    >
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
            Dúvidas frequentes
          </span>
          <h2
            id="faq-heading"
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] text-ink"
          >
            {faq.title}
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-offwhite/45 px-5 sm:px-8">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;

            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] sm:text-base font-semibold text-ink transition-colors hover:text-burgundy cursor-pointer"
                >
                  <span>{item.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "border-burgundy bg-burgundy text-white rotate-180"
                        : "border-ink/15 bg-white text-ink-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-[15px] leading-[1.7] text-ink-muted pr-4 sm:pr-10">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
