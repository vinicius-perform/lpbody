import React from "react";
import type { Metadata } from "next";
import { LANDING_CONTENT } from "@/data/landing-content";
import { BrandLogo } from "@/components/BrandLogo";
import { CheckIcon } from "@/components/Icons";
import { Footer } from "@/components/Footer";
import { ThankYouClient } from "@/components/ThankYouClient";

export const metadata: Metadata = {
  title: "Candidatura Recebida | Bodyincision",
  description:
    "Recebemos sua candidatura ao programa paciente modelo da Bodyincision.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ObrigadoPage() {
  const { thankYou } = LANDING_CONTENT;

  return (
    <>
      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-espresso px-4 py-16 sm:py-24 text-white">
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: "radial-gradient(circle, #28468B 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-xl rounded-3xl border border-[#8AB0FF]/20 bg-[#0B1224]/75 p-8 sm:p-12 text-center shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-sm">
          <div className="mb-8 flex justify-center">
            <BrandLogo variant="light" />
          </div>

          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#8AB0FF]/35 bg-burgundy text-white shadow-lg">
            <CheckIcon className="w-6 h-6" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-white">
            {thankYou.title}
          </h1>

          <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#CBD6EC]">
            {thankYou.text}
          </p>

          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#8C99B5]">
            {thankYou.secondaryNote}
          </p>

          <div className="mt-9 flex justify-center">
            <ThankYouClient />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
