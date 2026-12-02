"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { appendTrackingParamsToPath } from "@/lib/utm";

interface TrackedLinkProps {
  href: string;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
}

export function TrackedLink({
  href,
  className,
  "aria-label": ariaLabel,
  children,
}: TrackedLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    router.push(appendTrackingParamsToPath(href));
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
