"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { sections, siteConfig } from "@/lib/site-config";

export function GallerySection() {
  return (
    <section
      id={sections.gallery}
      aria-labelledby="gallery-heading"
      className="section-spacing relative overflow-hidden"
    >
      <Container>
        <ScrollReveal variant="up">
          <p className="mb-4 font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/60">
            04 — Галерея
          </p>
          <h2
            id="gallery-heading"
            className="max-w-lg font-display text-h2 font-light text-foreground"
          >
            Интерьер кальянной в Вичуге
          </h2>
          <p className="mt-4 max-w-md text-[0.9375rem] font-light leading-[1.8] text-muted md:text-[13px] md:leading-[1.85]">
            Реальный интерьер — без стоковых фото. Убедитесь сами, что атмосфера
            соответствует ожиданиям.
          </p>
        </ScrollReveal>
      </Container>

      <div className="mt-10 md:mt-16">
        <ScrollReveal variant="scale" delay={0.1}>
          <div className="relative md:ml-[12%] md:mr-[8%]">
            <figure className="relative aspect-[4/3] overflow-hidden md:aspect-[21/9] md:rounded-none">
              <Image
                src="/images/gallery-atmosphere.webp"
                alt={`Интерьер ${siteConfig.name} — lounge-бар с мягким освещением`}
                title={`Интерьер ${siteConfig.name}`}
                fill
                loading="lazy"
                decoding="async"
                className="object-cover object-[center_40%] md:object-center"
                sizes="(max-width: 768px) 100vw, 88vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent md:from-background/80"
                aria-hidden="true"
              />
            </figure>
            <figcaption className="mt-5 px-[var(--container-padding)] text-[0.9375rem] font-light leading-relaxed text-muted md:max-w-md md:px-0">
              Главный зал — мягкий свет, уют и пространство для неспешного отдыха
            </figcaption>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.15}>
          <div className="mobile-stack mt-8 px-[var(--container-padding)] md:ml-[12%] md:mt-10 md:px-0">
            <Button variant="primary" size="lg" asChild>
              <a href={`tel:${siteConfig.phones[0].tel}`}>
                Забронировать стол в этом зале
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
