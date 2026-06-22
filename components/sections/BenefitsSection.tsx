"use client";

import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { sections, siteConfig } from "@/lib/site-config";

export function BenefitsSection() {
  return (
    <section
      id={sections.benefits}
      aria-labelledby="benefits-heading"
      className="section-spacing relative border-t border-border/30 bg-background-secondary/40"
    >
      <Container>
        <ScrollReveal variant="up">
          <p className="font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/60">
            03 — Почему мы
          </p>
          <div className="premium-rule mt-6 w-16" aria-hidden="true" />
          <h2
            id="benefits-heading"
            className="mt-6 max-w-xl font-display text-h2 font-light text-foreground"
          >
            Почему выбирают кальянную SOHO в Вичуге
          </h2>
          <p className="mt-4 max-w-lg text-[0.9375rem] font-light leading-[1.8] text-muted md:text-[13px] md:leading-[1.85]">
            Коротко о том, что отличает нас — без лишних обещаний.
          </p>
        </ScrollReveal>

        <ul className="mt-10 divide-y divide-border/30 md:mt-14" role="list">
          {siteConfig.benefits.map((benefit, i) => (
            <ScrollReveal key={benefit.title} variant="up" delay={0.06 * i}>
              <li className="grid grid-cols-[2.75rem_1fr] gap-x-4 gap-y-1 py-7 sm:grid-cols-[4rem_1fr] sm:gap-8 md:py-10">
                <span className="font-display text-2xl font-light tabular-nums text-accent-light/35 sm:text-3xl md:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.125rem,4.5vw,1.75rem)] font-light leading-snug text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[0.9375rem] font-light leading-[1.8] text-muted md:text-sm md:leading-[1.85]">
                    {benefit.description}
                  </p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ul>

        <ScrollReveal variant="up" delay={0.2}>
          <div className="mt-10 flex flex-col gap-5 border-t border-border/30 pt-8 sm:flex-row sm:items-center sm:gap-8 md:mt-12 md:pt-10">
            <Button variant="primary" size="lg" className="shrink-0" asChild>
              <a href={`tel:${siteConfig.phones[0].tel}`}>Забронировать стол</a>
            </Button>
            <p className="text-[0.8125rem] font-light leading-relaxed text-muted sm:max-w-xs">
              Позвоните — подскажем свободные залы и актуальные акции
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
