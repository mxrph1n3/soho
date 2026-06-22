"use client";

import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import {
  getYandexMapUrl,
  getYandexMapWidgetUrl,
  getYandexRouteUrl,
} from "@/lib/map";
import { sections, siteConfig } from "@/lib/site-config";

export function ContactsSection() {
  return (
    <section
      id={sections.contacts}
      aria-labelledby="contacts-heading"
      className="section-spacing relative border-t border-border/30"
    >
      <Container>
        <ScrollReveal variant="up">
          <div className="mx-auto max-w-3xl text-left md:text-center">
            <p className="font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/60">
              06 — Контакты
            </p>
            <h2
              id="contacts-heading"
              className="mt-5 font-display text-h2 font-light text-foreground"
            >
              Как добраться до SOHO Lounge в Вичуге
            </h2>
            <p className="mt-4 max-w-md text-[0.9375rem] font-light leading-[1.8] text-muted md:mx-auto md:mt-5 md:text-[13px] md:leading-[1.85]">
              {siteConfig.fullAddress}. {siteConfig.addressNote}.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.08}>
          <div className="mx-auto mt-8 max-w-3xl overflow-hidden border border-border/40 md:mt-12">
            <iframe
              title={`Карта — ${siteConfig.name}`}
              src={getYandexMapWidgetUrl()}
              className="h-[min(52svh,20rem)] w-full border-0 grayscale-[0.2] contrast-[1.05] md:h-[min(50vh,22rem)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.12}>
          <address className="mx-auto mt-10 max-w-2xl not-italic md:mt-12">
            <dl className="grid gap-8 sm:grid-cols-2">
              <div className="text-left sm:text-left">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">Телефоны</dt>
                <dd className="mt-3 space-y-2">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex min-h-11 items-center text-base font-light text-foreground transition-colors duration-500 active:text-accent-light md:hover:text-accent-light"
                    >
                      {phone.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="text-left">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Режим работы
                </dt>
                <dd className="mt-3 space-y-1.5 text-[0.9375rem] font-light text-foreground md:text-sm">
                  {siteConfig.openingHoursDetailed.map((slot) => (
                    <p key={slot.days}>
                      <span className="text-muted">{slot.days}:</span> {slot.hours}
                    </p>
                  ))}
                </dd>
              </div>
              <div className="text-left sm:col-span-2">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted">Адрес</dt>
                <dd className="mt-3">
                  <a
                    href={getYandexMapUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[0.9375rem] font-light text-foreground transition-colors duration-500 active:text-accent-light md:text-sm md:hover:text-accent-light"
                  >
                    {siteConfig.fullAddress}
                  </a>
                </dd>
              </div>
            </dl>
          </address>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.16}>
          <div className="mobile-stack mx-auto mt-10 max-w-xl md:mt-12 md:justify-center">
            <Button variant="primary" size="lg" asChild>
              <a href={`tel:${siteConfig.phones[0].tel}`}>Позвонить · Забронировать</a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a
                href={getYandexRouteUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Построить маршрут
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
