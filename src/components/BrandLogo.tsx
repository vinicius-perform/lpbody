import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-white" : "text-ink";
  const subColor = isLight ? "text-[#D5CCC7]" : "text-ink-muted";
  const markSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <div className="inline-flex items-center gap-3 select-none" aria-label="Bodyincision">
      <svg
        className={markSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          stroke={isLight ? "rgba(255,255,255,0.2)" : "rgba(90,15,10,0.24)"}
          strokeWidth="1.2"
          fill={isLight ? "rgba(90,15,10,0.35)" : "rgba(90,15,10,0.06)"}
        />
        {/* Monograma arquitetônico que remete a contorno corporal e precisão institucional */}
        <path
          d="M14.5 10.5C18.5 10.5 22.5 12.2 22.5 15.6C22.5 18.1 20.1 19.6 17.8 20.1C21.2 20.7 24.5 22.6 24.5 25.8C24.5 29.2 20.6 30.5 15.2 30.5"
          stroke={isLight ? "#FFFFFF" : "#5A0F0A"}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M25.5 10.5C23.1 13.8 22.4 17.5 23.8 20.4C25.3 23.5 25.1 27.1 23 30.5"
          stroke="#B3251C"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-[17px] sm:text-[18px] font-semibold tracking-[0.18em] uppercase ${textColor}`}
        >
          Bodyincision
        </span>
        <span
          className={`mt-1 text-[9px] font-medium tracking-[0.24em] uppercase ${subColor}`}
        >
          Estética Corporal
        </span>
      </div>
    </div>
  );
}
