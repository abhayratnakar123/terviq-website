import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Terviq mark: a geometric "T" followed by a signal-orange block, a full stop
 * that reads as "delivered". It reflects the tagline:
 * engineering products, delivering progress.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="8" fill="var(--foreground)" />
      <path d="M7.5 8h17v4.6h-6.2V24.5h-4.6V12.6H7.5z" fill="var(--background)" />
      <rect x="20.2" y="19.9" width="4.3" height="4.6" rx="0.8" fill="#FF4F1A" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Terviq Technologies, home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-semibold tracking-[-0.04em] text-foreground">Terviq</span>
        <span className="mt-1 font-mono text-[8.5px] tracking-[0.28em] text-muted-foreground uppercase">
          Technologies
        </span>
      </span>
    </Link>
  );
}
