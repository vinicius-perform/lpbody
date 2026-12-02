"use client";

import React, { useEffect, useRef } from "react";
import { captureTrackingParams } from "@/lib/utm";
import { trackThankYouView } from "@/lib/tracking";
import { ArrowLeftIcon } from "./Icons";
import { TrackedLink } from "./TrackedLink";

export function ThankYouClient() {
  const hasTracked = useRef(false);

  useEffect(() => {
    captureTrackingParams();

    if (!hasTracked.current) {
      hasTracked.current = true;
      trackThankYouView();
    }
  }, []);

  return (
    <TrackedLink
      href="/"
      className="inline-flex items-center gap-2 rounded-[10px] border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-white/10"
    >
      <ArrowLeftIcon className="w-4 h-4" />
      <span>Voltar para a página inicial</span>
    </TrackedLink>
  );
}
