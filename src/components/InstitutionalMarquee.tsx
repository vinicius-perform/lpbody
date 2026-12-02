import React from "react";
import { LANDING_CONTENT } from "@/data/landing-content";

export function InstitutionalMarquee() {
  const { items } = LANDING_CONTENT.marquee;

  const renderTrack = (prefix: string) => (
    <div className="flex shrink-0 items-center">
      {[0, 1, 2].map((repeatIndex) => (
        <div key={`${prefix}-${repeatIndex}`} className="flex items-center">
          {items.map((text, idx) => (
            <React.Fragment key={`${prefix}-${repeatIndex}-${idx}`}>
              <span className="px-5 sm:px-7 text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#D8E2F5]">
                {text}
              </span>
              <span
                className="h-1 w-1 rounded-full bg-[#8AB0FF]"
                aria-hidden="true"
              />
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden border-y border-[#8AB0FF]/15 bg-[#080D1B] py-3.5"
      aria-label="Bodyincision — Protocolos em Estética Corporal e Programa Paciente Modelo"
    >
      <div className="animate-marquee">
        {renderTrack("a")}
        {renderTrack("b")}
      </div>
    </div>
  );
}
