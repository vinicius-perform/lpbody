"use client";

import React from "react";
import { ArrowRightIcon } from "./Icons";

interface CtaScrollButtonProps {
  label: string;
  targetId?: string;
  variant?: "primary" | "light" | "outline";
  className?: string;
  fullWidth?: boolean;
}

export function scrollToQualificationForm(targetId = "form-candidatura") {
  if (typeof document === "undefined") return;
  const el = document.getElementById(targetId);
  if (!el) return;

  el.scrollIntoView({ behavior: "smooth", block: "center" });

  // Foca o campo de nome após o scroll suave para agilizar a conversão
  window.setTimeout(() => {
    const firstInput = el.querySelector<HTMLInputElement>("input[name='nome']");
    firstInput?.focus({ preventScroll: true });
  }, 450);
}

export function CtaScrollButton({
  label,
  targetId = "form-candidatura",
  variant = "primary",
  className = "",
  fullWidth = false,
}: CtaScrollButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-[10px] px-6 py-4 text-[13px] sm:text-sm font-semibold tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer active:scale-[0.99]";

  const variants = {
    primary:
      "bg-crimson text-white shadow-[0_12px_30px_-10px_rgba(179,37,28,0.65)] hover:bg-crimson-hover",
    light:
      "bg-white text-ink shadow-[0_12px_30px_-12px_rgba(0,0,0,0.4)] hover:bg-offwhite",
    outline:
      "border border-white/25 bg-white/5 text-white hover:bg-white/10 hover:border-white/40",
  };

  return (
    <button
      type="button"
      onClick={() => scrollToQualificationForm(targetId)}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <span>{label}</span>
      <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}
