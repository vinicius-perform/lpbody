import React from "react";
import { LANDING_CONTENT } from "@/data/landing-content";
import { BrandLogo } from "./BrandLogo";
import { TrackedLink } from "./TrackedLink";

export function Footer() {
  return (
    <footer className="border-t border-[#8AB0FF]/15 bg-[#04060D] pt-12 pb-24 sm:pt-14 md:pb-14 text-[#9CA9C4]">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandLogo variant="light" size="sm" />
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <nav
              aria-label="Links legais"
              className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#D2DCF0]"
            >
              <TrackedLink
                href="/politica-de-privacidade"
                className="transition-colors hover:text-white underline-offset-4 hover:underline"
              >
                Política de Privacidade
              </TrackedLink>
              <TrackedLink
                href="/termos-de-uso"
                className="transition-colors hover:text-white underline-offset-4 hover:underline"
              >
                Termos de Uso
              </TrackedLink>
            </nav>
            <p className="text-xs text-[#7E8CA8]">{LANDING_CONTENT.footer.copyright}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[11.5px] leading-relaxed text-[#7E8CA8]">
            {LANDING_CONTENT.footer.legalDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
