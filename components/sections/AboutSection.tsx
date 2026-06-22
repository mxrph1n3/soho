"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { AboutBackground } from "@/components/effects/AboutBackground";
import { Container } from "@/components/layout/Container";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { duration, ease, stagger } from "@/lib/motion/easing";
import { lineExpand, slideFromLeft } from "@/lib/motion/variants";
import { sections, siteConfig } from "@/lib/site-config";

const labelContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const headingContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.base,
      delayChildren: 0.2,
    },
  },
};

const headingLine = (lite: boolean) => ({
  hidden: { y: lite ? "100%" : "115%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: lite ? duration.base : duration.slow,
      ease: ease.luxury,
    },
  },
});

const bodyReveal = (lite: boolean) => ({
  hidden: {
    opacity: 0,
    y: lite ? 16 : 28,
    filter: lite ? "blur(0px)" : "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: lite ? duration.base : duration.slow,
      ease: ease.entrance,
      delay: lite ? 0.2 : 0.45,
    },
  },
});

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const prefersReducedMotion = useReducedMotion();
  const lite = isMobile || !!prefersReducedMotion;
  const isInView = useInView(sectionRef, {
    once: true,
    margin: lite ? "-6% 0px" : "-12% 0px",
  });

  return (
    <section
      ref={sectionRef}
      id={sections.about}
      aria-labelledby="about-heading"
      className="section-spacing relative overflow-hidden"
    >
      <AboutBackground isActive={isInView && !isMobile} />
      <Container className="relative z-10">
        <div className="grid-soho items-start">
          <motion.div
            variants={labelContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="col-span-12 lg:col-span-4"
          >
            <motion.p
              variants={slideFromLeft}
              className="font-body text-[10px] font-light uppercase tracking-[0.28em] text-muted/60"
            >
              02 — О нас
            </motion.p>
            <motion.div
              variants={lineExpand}
              className="mt-6 h-px w-12 origin-left bg-accent/40"
              aria-hidden="true"
            />
          </motion.div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <motion.h2
              id="about-heading"
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={headingContainer}
              className="font-display text-h2 font-light leading-[1.12] tracking-[-0.02em] text-foreground md:leading-[1.08]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" variants={headingLine(lite)}>
                  Место, куда приходят
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block text-muted" variants={headingLine(lite)}>
                  после рабочего дня
                </motion.span>
              </span>
            </motion.h2>

            <motion.p
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={bodyReveal(lite)}
              className="mt-6 max-w-2xl text-[0.9375rem] font-light leading-[1.85] text-muted md:mt-8 md:text-base md:leading-[1.9]"
            >
              {siteConfig.aboutText}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  );
}
