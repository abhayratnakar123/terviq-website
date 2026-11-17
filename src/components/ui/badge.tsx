import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border", {
  variants: {
    variant: {
      default: "border-foreground/20 px-3 py-1 text-sm text-foreground",
      tech: "border-border px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-muted-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
