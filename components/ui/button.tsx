import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group relative inline-flex items-center justify-center gap-2.5",
    "whitespace-nowrap font-body font-light tracking-[0.08em] uppercase",
    "transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-light/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-40",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "border border-accent/40 bg-accent/10 text-foreground",
          "hover:border-accent/60 hover:bg-accent/18",
        ].join(" "),
        secondary: [
          "border border-foreground/20 bg-transparent text-foreground/90",
          "hover:border-foreground/35 hover:text-foreground",
        ].join(" "),
        glass: [
          "border border-border/60 bg-foreground/[0.03] text-foreground backdrop-blur-md",
          "hover:border-border-hover hover:bg-foreground/[0.06]",
          "active:scale-[0.98]",
        ].join(" "),
        ghost: [
          "text-muted hover:text-foreground hover:bg-foreground/[0.04]",
        ].join(" "),
        link: "text-accent-light underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-12 px-7 text-[13px]",
        sm: "h-10 px-5 text-[12px]",
        lg: "min-h-14 h-14 w-full px-9 text-[13px] max-md:min-h-[3.25rem] md:w-auto md:px-10 md:text-sm",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
