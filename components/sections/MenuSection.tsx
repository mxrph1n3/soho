"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import {
  featuredOffers,
  formatPrice,
  menuSections,
} from "@/lib/menu-data";
import { sections, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const [activeTab, setActiveTab] = useState(menuSections[0]?.id ?? "hookah");

  const activeSection = menuSections.find((s) => s.id === activeTab);

  return (
    <section
      id={sections.menu}
      aria-labelledby="menu-heading"
      className="section-spacing relative border-t border-border/30"
    >
      <Container>
        <div className="grid-soho">
          <ScrollReveal
            variant="left"
            className="col-span-12 lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/60">
              05 — Меню
            </p>
            <h2
              id="menu-heading"
              className="mt-5 font-display text-h2 font-light text-foreground"
            >
              Меню и цены кальянной
            </h2>
            <p className="mt-5 text-[0.9375rem] font-light leading-[1.8] text-muted md:text-[13px] md:leading-[1.85]">
              Актуальные цены на кальяны, табак и услуги. Наличие и акции — у
              администратора по телефону.
            </p>

            <div className="mt-8 space-y-4 md:mt-10">
              <p className="text-[10px] uppercase tracking-[0.16em] text-accent-light/70">
                Акции
              </p>
              {featuredOffers.map((offer) => (
                <div key={offer.name} className="border-l border-accent/25 pl-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-light text-foreground">{offer.name}</span>
                    {"price" in offer && offer.price > 0 && (
                      <span className="text-sm tabular-nums text-accent-light">
                        {formatPrice(offer.price)}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[12px] font-light text-muted">{offer.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 hidden lg:block">
              <Button variant="primary" size="lg" className="w-full" asChild>
                <a href={`tel:${siteConfig.phones[0].tel}`}>
                  Забронировать · уточнить акции
                </a>
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.1} className="col-span-12 lg:col-span-7">
            <div
              className="-mx-[var(--container-padding)] flex gap-2 overflow-x-auto border-b border-border/40 px-[var(--container-padding)] pb-1 scrollbar-none md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-4"
              role="tablist"
              aria-label="Категории меню"
            >
              {menuSections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === section.id}
                  aria-controls={`menu-panel-${section.id}`}
                  onClick={() => setActiveTab(section.id)}
                  className={cn(
                    "shrink-0 min-h-11 px-4 py-2.5 text-[12px] font-light tracking-wide transition-colors duration-500 md:min-h-0 md:px-4 md:py-2",
                    activeTab === section.id
                      ? "border-b border-accent-light/60 text-foreground"
                      : "text-muted active:text-foreground/80 md:hover:text-foreground/80"
                  )}
                >
                  {section.title}
                </button>
              ))}
            </div>

            {activeSection && (
              <div
                id={`menu-panel-${activeSection.id}`}
                role="tabpanel"
                className="pt-5 md:pt-6"
              >
                <p className="mb-5 text-[0.9375rem] font-light leading-relaxed text-muted md:mb-6 md:text-[13px]">
                  {activeSection.description}
                </p>
                <ul className="divide-y divide-border/40">
                  {activeSection.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.9375rem] font-light text-foreground md:text-sm">
                          {item.name}
                        </p>
                        {item.description && (
                          <p className="mt-1 text-[12px] font-light leading-relaxed text-muted">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 text-[0.9375rem] tabular-nums text-accent-light md:text-sm">
                        {formatPrice(item.price, item.priceLabel)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 lg:hidden">
              <Button variant="primary" size="lg" className="w-full" asChild>
                <a href={`tel:${siteConfig.phones[0].tel}`}>
                  Забронировать · уточнить акции
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
