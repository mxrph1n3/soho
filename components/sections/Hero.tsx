"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getYandexRouteUrl } from "@/lib/map";
import { duration, ease } from "@/lib/motion/easing";
import { sections, siteConfig } from "@/lib/site-config";

const fadeUp = (delay = 0, lite = false) => ({
  hidden: { opacity: 0, y: lite ? 12 : 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: lite ? duration.base : duration.slow,
      ease: ease.luxury,
      delay: lite ? delay * 0.6 : delay,
    },
  },
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const prefersReducedMotion = useReducedMotion();
  const liteMotion = isMobile || !!prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    liteMotion ? ["0%", "0%"] : ["0%", "14%"]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    liteMotion ? [1, 1] : [1.06, 1.12]
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id={sections.home}
      aria-label={`${siteConfig.name} — главная`}
      className="relative min-h-[100dvh] min-h-[100svh] overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          style={{ y: imageY, scale: imageScale }}
        >
          <Image
            src="/images/hero-hookah.webp"
            alt={`Кальян в ${siteConfig.name} — дымные миксы и lounge-атмосфера в ${siteConfig.city}`}
            title={`Кальян — ${siteConfig.name}, ${siteConfig.city}`}
            fill
            priority
            fetchPriority="high"
            className="object-cover object-[center_60%] md:object-[62%_45%]"
            sizes="100vw"
            quality={90}
          />
        </motion.div>
        <div className="absolute inset-0 bg-background/45 md:bg-background/35" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20 md:from-transparent md:via-transparent md:to-background/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-background via-background/75 to-transparent md:block"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden bg-[radial-gradient(ellipse_90%_70%_at_75%_45%,transparent_0%,rgba(9,9,11,0.55)_100%)] md:block"
          aria-hidden="true"
        />
      </div>

      <Container
        className="relative z-10 flex min-h-[100dvh] min-h-[100svh] flex-col justify-end pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] pt-[calc(4.75rem+env(safe-area-inset-top,0px))] md:justify-center md:pb-0 md:pt-32"
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          initial="hidden"
          animate="visible"
          className="grid-soho w-full items-end lg:items-center"
        >
          <div className="col-span-12 lg:col-span-7 xl:col-span-6">
            <motion.p
              variants={fadeUp(0, liteMotion)}
              className="mb-5 hidden items-center gap-4 font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/70 sm:flex md:mb-9"
            >
              <span
                className="h-px w-10 shrink-0 bg-gradient-to-r from-accent/70 to-transparent"
                aria-hidden="true"
              />
              {siteConfig.hero.offer}
            </motion.p>

            <motion.p
              variants={fadeUp(0, liteMotion)}
              className="mb-4 font-body text-[10px] font-light uppercase tracking-[0.24em] text-muted/65 sm:hidden"
            >
              {siteConfig.city} · {siteConfig.hero.offer}
            </motion.p>

            <motion.h1 variants={fadeUp(0.06, liteMotion)} className="hero-wordmark">
              <span className="hero-wordmark-soho block font-display font-light uppercase text-foreground">
                SOHO
              </span>
              <span className="hero-wordmark-lounge font-script text-gradient-gold">
                Lounge
              </span>
              <span className="sr-only"> — {siteConfig.hero.priceHook}</span>
            </motion.h1>

            <motion.div
              variants={fadeUp(0.1, liteMotion)}
              className="hero-offer-badge"
              aria-label={siteConfig.hero.priceHook}
            >
              <span className="hero-offer-label">Кальяны от</span>
              <span className="hero-offer-price" aria-hidden="true">
                550 ₽
              </span>
              <span className="hero-offer-note">Акции уточняйте у администратора</span>
            </motion.div>

            <motion.p
              variants={fadeUp(0.18, liteMotion)}
              className="mt-4 hidden max-w-xl font-display text-[clamp(1.25rem,2.8vw,1.875rem)] font-light leading-[1.25] tracking-[-0.02em] text-foreground/85 md:mt-6 md:block"
            >
              {siteConfig.hero.audience}
            </motion.p>

            <motion.p
              variants={fadeUp(0.22, liteMotion)}
              className="mt-3 max-w-md text-[0.9375rem] font-light leading-[1.75] text-muted md:mt-4 md:text-base"
            >
              <span className="md:hidden">{siteConfig.hero.audience}. </span>
              {siteConfig.tagline}. Три зала, PlayStation, караоке.
            </motion.p>

            <motion.nav
              variants={fadeUp(0.28, liteMotion)}
              aria-label="Основные действия"
              className="mobile-stack mt-7 md:mt-11"
            >
              <Button variant="primary" size="lg" asChild>
                <a href={`tel:${siteConfig.phones[0].tel}`}>Забронировать стол</a>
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
            </motion.nav>

            <motion.div
              variants={fadeUp(0.34, liteMotion)}
              className="mt-8 border-t border-border/35 pt-6 lg:hidden"
            >
              <p className="font-body text-[10px] font-light uppercase tracking-[0.22em] text-muted/60">
                Режим работы
              </p>
              <ul className="mt-3 space-y-2">
                {siteConfig.openingHoursDetailed.map(({ days, hours }) => (
                  <li
                    key={days}
                    className="flex items-baseline justify-between gap-4 text-[13px] font-light"
                  >
                    <span className="text-muted">{days}</span>
                    <span className="text-foreground/90">{hours}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeUp(0.4, liteMotion)}
              className="mt-8 hidden flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/35 pt-7 font-body text-[10px] font-light uppercase tracking-[0.22em] text-muted/65 md:mt-12 md:flex"
            >
              <a
                href={`tel:${siteConfig.phones[0].tel}`}
                className="transition-colors hover:text-accent-light"
              >
                {siteConfig.phoneDisplay}
              </a>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span>{siteConfig.streetAddress}</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span>с 18:00</span>
            </motion.div>
          </div>

          <motion.aside
            variants={fadeUp(0.18, liteMotion)}
            className="col-span-12 mt-12 hidden lg:col-span-4 lg:col-start-9 lg:mt-0 lg:block xl:col-span-5 xl:col-start-8"
            aria-label="Режим работы и доверие"
          >
            <div className="premium-panel ml-auto max-w-xs">
              <p className="font-body text-[10px] font-light uppercase tracking-[0.26em] text-muted/60">
                Режим работы
              </p>
              <div className="premium-rule mt-4 w-12" aria-hidden="true" />
              <ul className="mt-5 space-y-3">
                {siteConfig.openingHoursDetailed.map(({ days, hours }) => (
                  <li
                    key={days}
                    className="flex items-baseline justify-between gap-4 border-b border-border/20 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-[13px] font-light text-muted">{days}</span>
                    <span className="font-display text-sm text-foreground/90">{hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border/20 pt-5 text-[12px] font-light leading-relaxed text-muted">
                {siteConfig.fullAddress}
              </p>
            </div>
          </motion.aside>
        </motion.div>
      </Container>
    </section>
  );
}
