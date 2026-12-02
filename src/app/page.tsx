import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { InstitutionalMarquee } from "@/components/InstitutionalMarquee";
import { ResultsCarousel } from "@/components/ResultsCarousel";
import { SelectionSteps } from "@/components/SelectionSteps";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />
        <InstitutionalMarquee />
        <ResultsCarousel />
        <SelectionSteps />
        <FaqAccordion />
        <FinalCtaSection />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
