import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <defs>
        <linearGradient id="terviq-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="oklch(0.65 0.19 262)" />
          <stop offset="1" stopColor="oklch(0.8 0.13 205)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#terviq-mark)" />
      <path d="M9 10.5h14M16 10.5V23" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="22.5" cy="21.5" r="2" fill="#fff" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Terviq Technologies home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark />
      <span className="flex items-baseline gap-1.5 text-[17px] font-semibold tracking-tight text-foreground">
        Terviq
        <span className="hidden font-normal text-muted-foreground sm:inline">Technologies</span>
      </span>
    </Link>
  );
}
