import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase transition-colors duration-[400ms]",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card/60 text-muted backdrop-blur-sm",
        accent:
          "border-accent/30 bg-accent/10 text-accent-light",
        gold:
          "border-accent-light/25 bg-accent/15 text-accent-light",
        outline:
          "border-foreground/20 bg-transparent text-foreground/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
