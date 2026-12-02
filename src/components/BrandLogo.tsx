import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-white" : "text-ink";
  const subColor = isLight ? "text-[#9EB1D6]" : "text-ink-muted";
  const markSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div className="inline-flex items-center gap-3 select-none" aria-label="Bodyincision">
      <svg
        className={markSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r="20.5"
          stroke={isLight ? "rgba(138,176,255,0.28)" : "rgba(38,67,133,0.22)"}
          strokeWidth="1"
          fill={isLight ? "rgba(25,44,88,0.28)" : "rgba(38,67,133,0.06)"}
        />
        {/* Monograma caligráfico fluido inspirado na assinatura visual da Bodyincision */}
        <path
          d="M16 11.5C21.2 10.2 26.8 11.4 27.6 15.2C28.2 18 24.8 19.9 21 20.6C25.5 21 29.5 23.1 29 27C28.4 31.2 22.8 33.4 16.5 32.5"
          stroke={isLight ? "#FFFFFF" : "#0B101B"}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M17.8 11.8C16.2 17.8 15.4 25.4 16.8 32.2"
          stroke={isLight ? "#8AB0FF" : "#264385"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[22px] sm:text-[24px] font-medium tracking-[0.02em] ${textColor}`}
        >
          Bodyincision
        </span>
        <span
          className={`mt-1 text-[9px] font-medium tracking-[0.22em] uppercase ${subColor}`}
        >
          Protocolos em estética corporal
        </span>
      </div>
    </div>
  );
}
