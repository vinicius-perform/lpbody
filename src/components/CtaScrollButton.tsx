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
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[13px] sm:text-sm font-semibold tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer active:scale-[0.99]";

  const variants = {
    primary:
      "border border-[#8AB0FF]/35 bg-gradient-to-r from-[#1E366D] via-[#3459A8] to-[#1E366D] text-white shadow-[0_14px_34px_-10px_rgba(43,78,158,0.65),inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-110",
    light:
      "border border-white/60 bg-white text-ink shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)] hover:bg-offwhite",
    outline:
      "border border-[#8AB0FF]/30 bg-[#122040]/45 text-white hover:bg-[#192C58]/65 hover:border-[#8AB0FF]/50",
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
