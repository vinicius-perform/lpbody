"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LANDING_CONTENT, SITE_CONFIG } from "@/data/landing-content";
import { appendTrackingParamsToPath } from "@/lib/utm";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const [privacyUrl, setPrivacyUrl] = useState("/politica-de-privacidade");
  const [termsUrl, setTermsUrl] = useState("/termos-de-uso");

  useEffect(() => {
    setPrivacyUrl(appendTrackingParamsToPath("/politica-de-privacidade"));
    setTermsUrl(appendTrackingParamsToPath("/termos-de-uso"));
  }, []);

  return (
    <footer className="border-t border-white/10 bg-[#0B0606] py-12 sm:py-14 text-[#B8ABA5]">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <BrandLogo variant="light" size="sm" />
            <p className="max-w-md text-xs leading-relaxed text-[#9C8E88]">
              {SITE_CONFIG.legal.companyName} — CNPJ: {SITE_CONFIG.legal.cnpj}
              <br />
              {SITE_CONFIG.legal.address}
              <br />
              {SITE_CONFIG.legal.technicalDirector}
            </p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <nav aria-label="Links legais" className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#D5CCC7]">
              <Link
                href={privacyUrl}
                className="transition-colors hover:text-white underline-offset-4 hover:underline"
              >
                Política de Privacidade
              </Link>
              <Link
                href={termsUrl}
                className="transition-colors hover:text-white underline-offset-4 hover:underline"
              >
                Termos de Uso
              </Link>
            </nav>
            <p className="text-xs text-[#8D7E78]">{LANDING_CONTENT.footer.copyright}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[11.5px] leading-relaxed text-[#8D7E78]">
            {LANDING_CONTENT.footer.legalDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
