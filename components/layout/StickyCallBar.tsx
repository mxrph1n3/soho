"use client";

import { Phone } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function StickyCallBar() {
  const { isScrolled } = useScrollPosition(480);

  return (
    <div
      className={cn(
        "safe-bottom safe-x fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-xl transition-transform duration-500 md:hidden",
        isScrolled ? "translate-y-0" : "translate-y-full"
      )}
      role="complementary"
      aria-label="Быстрый звонок"
    >
      <a
        href={`tel:${siteConfig.phones[0].tel}`}
        className="flex min-h-14 items-center justify-center gap-2.5 border border-accent/40 bg-accent/10 font-body text-[12px] font-light uppercase tracking-[0.08em] text-foreground transition-colors active:bg-accent/18"
      >
        <Phone className="size-4 text-accent-light" strokeWidth={1.5} aria-hidden="true" />
        Позвонить · Забронировать
      </a>
    </div>
  );
}
