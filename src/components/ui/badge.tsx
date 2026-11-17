import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-primary/30 bg-primary/10 px-3 py-1 text-primary",
        outline: "border-border bg-white/[0.02] px-3 py-1 text-muted-foreground",
        tech: "border-border bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-foreground/80",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
