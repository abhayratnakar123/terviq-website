import { ArrowDown, ArrowRight, CornerDownRight } from "lucide-react";

import type { DiagramTier, FlowStep } from "@/lib/content/case-studies";
import { cn } from "@/lib/utils";

/**
 * Diagrams are plain HTML rather than images, so they reflow on small screens,
 * inherit the section's light or dark theme and stay readable by screen readers.
 */

export function ArchitectureDiagram({ tiers, caption }: { tiers: DiagramTier[]; caption: string }) {
  return (
    <figure className="rounded-2xl border border-border bg-card p-4 sm:p-8">
      <ol aria-label="System architecture, top to bottom" className="space-y-0">
        {tiers.map((tier, i) => (
          <li key={tier.label}>
            {i > 0 && (
              <div className="flex justify-center py-2 text-muted-foreground lg:pl-40" aria-hidden="true">
                <ArrowDown className="size-4" />
              </div>
            )}
            <div className="grid gap-3 lg:grid-cols-[9rem_1fr] lg:items-center lg:gap-6">
              <p className="label">
                <span className="text-accent-text">{String(i + 1).padStart(2, "0")}</span> {tier.label}
              </p>
              <ul
                className={cn(
                  "grid gap-2 sm:gap-3",
                  tier.nodes.length > 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-3",
                )}
              >
                {tier.nodes.map((node) => (
                  <li
                    key={node.name}
                    className={cn(
                      "rounded-xl border px-4 py-3",
                      i === 1 ? "border-signal/50 bg-signal/10" : "border-border bg-background",
                    )}
                  >
                    <p className="text-[15px] font-medium tracking-[-0.01em]">{node.name}</p>
                    {node.note && <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{node.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function FlowDiagram({
  steps,
  branches,
  caption,
}: {
  steps: FlowStep[];
  branches: FlowStep[];
  caption: string;
}) {
  return (
    <figure className="rounded-2xl border border-border bg-card p-4 sm:p-8">
      <ol aria-label="Main flow" className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex">
            <div className="flex w-full flex-col rounded-xl border border-border bg-background p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                {step.tag && (
                  <span className="truncate rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {step.tag}
                  </span>
                )}
              </div>
              <p className="mt-4 text-lg font-medium tracking-[-0.02em]">{step.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </div>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-[18px] z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-muted-foreground xl:grid"
              >
                <ArrowRight className="size-3" />
              </span>
            )}
          </li>
        ))}
      </ol>

      {branches.length > 0 && (
        <div className="mt-6 border-t border-dashed border-border pt-6">
          <p className="label">Exception paths</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {branches.map((b) => (
              <li key={b.title} className="flex gap-3 rounded-xl border border-dashed border-foreground/25 p-4">
                <CornerDownRight className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <p className="font-medium">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
