"use client";

import React, { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons";
import { scrollToQualificationForm } from "./CtaScrollButton";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const selectionEl = document.getElementById("como-funciona");
    if (!selectionEl) return;

    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const rect = selectionEl.getBoundingClientRect();
      // Exibe somente quando o usuário entra efetivamente na seção PROCESSO DE SELEÇÃO (#como-funciona)
      const reachedSelection = rect.top <= window.innerHeight * 0.45;
      setVisible(reachedSelection);
    };

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#8AB0FF]/20 bg-espresso/95 px-4 py-3 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <button
        type="button"
        onClick={() => scrollToQualificationForm("form-candidatura")}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#8AB0FF]/35 bg-gradient-to-r from-[#1E366D] via-[#3459A8] to-[#1E366D] px-5 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase text-white shadow-lg active:scale-[0.99]"
      >
        <span>QUERO SER PACIENTE MODELO</span>
        <ArrowRightIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
