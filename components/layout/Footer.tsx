"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Container } from "@/components/layout/Container";
import { getYandexMapUrl } from "@/lib/map";
import { navLinks, sectionLinks, siteConfig } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="safe-bottom relative mt-auto overflow-hidden pb-[env(safe-area-inset-bottom,0px)]"
      role="contentinfo"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
        aria-hidden="true"
      />

      <Container as="div" className="py-16 md:py-24">
        <div className="grid-soho">
          <ScrollReveal variant="left" className="col-span-12 lg:col-span-5">
            <AnchorLink
              href={sectionLinks.home}
              aria-label={`${siteConfig.name} — на главную`}
              className="inline-flex min-h-11 items-center"
            >
              <Image
                src="/images/logo-soho-lounge.png"
                alt={`${siteConfig.name} — логотип кальянной в ${siteConfig.city}`}
                title={siteConfig.name}
                width={302}
                height={161}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto object-contain md:h-12"
              />
            </AnchorLink>
            <p className="mt-5 max-w-sm text-[0.9375rem] font-light leading-[1.85] text-muted md:mt-6 md:text-[13px] md:leading-[1.9]">
              Кальянная и lounge-bar в {siteConfig.city}. {siteConfig.tagline}.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.08} className="col-span-12 mt-10 sm:col-span-6 lg:col-span-2 lg:mt-0">
            <nav aria-label="Навигация в подвале">
              <h2 className="mb-4 font-body text-[10px] font-light uppercase tracking-[0.22em] text-foreground/50 md:mb-5">
                Разделы
              </h2>
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <AnchorLink
                      href={link.href}
                      className="link-hover flex min-h-11 items-center text-[0.9375rem] font-light text-muted md:text-[13px]"
                    >
                      {link.label}
                    </AnchorLink>
                  </li>
                ))}
              </ul>
            </nav>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.12} className="col-span-12 mt-8 sm:col-span-6 lg:col-span-5 lg:mt-0">
            <address className="not-italic">
              <h2 className="mb-4 font-body text-[10px] font-light uppercase tracking-[0.22em] text-foreground/50 md:mb-5">
                Контакты
              </h2>
              <ul className="space-y-1 text-[0.9375rem] font-light text-muted md:space-y-3.5 md:text-[13px]">
                {siteConfig.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="link-hover flex min-h-11 items-center">
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={getYandexMapUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover inline-flex min-h-11 items-center"
                  >
                    {siteConfig.fullAddress}
                  </a>
                </li>
                <li className="flex min-h-11 items-center">{siteConfig.addressNote}</li>
                <li className="flex min-h-11 items-center">
                  <time dateTime="Mo-Th 18:00-02:00">
                    {siteConfig.openingHoursDisplay}
                  </time>
                </li>
                <li>
                  <a
                    href={siteConfig.social.catalog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover inline-flex min-h-11 items-center"
                  >
                    Каталог на orgs.biz
                  </a>
                </li>
              </ul>
            </address>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="up" delay={0.2}>
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/50 pt-6 md:mt-14 md:flex-row md:items-center md:gap-4 md:pt-8">
            <p className="text-[11px] font-light leading-relaxed text-muted/70">
              © {currentYear} {siteConfig.name} · {siteConfig.city},{" "}
              {siteConfig.region}
            </p>
            <p className="text-[11px] font-light leading-relaxed text-muted/50">
              Кальянная · Lounge · Hookah · {siteConfig.streetAddress}
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </footer>
  );
}
