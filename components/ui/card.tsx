import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    hover?: boolean;
    variant?: "default" | "editorial" | "minimal";
  }
>(({ className, hover = false, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
      variant === "default" &&
        "rounded-2xl border border-border/50 bg-card/20 p-6 backdrop-blur-md md:p-8",
      variant === "editorial" &&
        "rounded-none border-l border-accent/30 bg-transparent py-6 pl-6 md:py-8 md:pl-8",
      variant === "minimal" &&
        "rounded-xl border border-border/30 bg-foreground/[0.02] p-5 md:p-6",
      hover && "hover:-translate-y-1 hover:border-border-hover hover:bg-card/30",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("mb-4 flex flex-col gap-2", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("font-display text-h3 font-light text-foreground", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-[13px] font-light leading-[1.85] text-muted", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
