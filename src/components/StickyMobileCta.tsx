"use client";

import React, { useEffect, useState } from "react";
import { ArrowRightIcon } from "./Icons";
import { scrollToQualificationForm } from "./CtaScrollButton";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const formEl = document.getElementById("form-candidatura");
    if (!formEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Exibe apenas no mobile quando o formulário principal não estiver visível
          setVisible(!entry.isIntersecting);
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(formEl);
    return () => observer.disconnect();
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
