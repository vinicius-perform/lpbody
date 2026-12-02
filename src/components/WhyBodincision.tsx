import React from "react";
import Image from "next/image";
import { LANDING_CONTENT } from "@/data/landing-content";
import { CheckIcon } from "./Icons";

export function WhyBodincision() {
  const { whyBodyincision: whyBodincision } = LANDING_CONTENT;

  return (
    <section
      id="conheca-a-bodincision"
      aria-labelledby="brand-heading"
      className="bg-offwhite py-16 sm:py-24 text-ink"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Fotografia institucional do ambiente */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_24px_60px_-24px_rgba(17,9,9,0.22)]">
              <Image
                src={whyBodincision.image}
                alt={whyBodincision.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Apresentação institucional da marca (sem personalização em uma única médica) */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
              Autoridade institucional
            </span>
            <h2
              id="brand-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-ink"
            >
              {whyBodincision.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-[1.7] text-ink-muted">
              {whyBodincision.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whyBodincision.differentials.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-ink/10 bg-white p-5 transition-colors hover:border-burgundy/25"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-white">
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
