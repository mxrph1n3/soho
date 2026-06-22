"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Container } from "@/components/layout/Container";
import {
  navLinks,
  sectionLinks,
  sections,
  siteConfig,
} from "@/lib/site-config";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useActiveSection } from "@/hooks/useScrollProvider";
import { duration, ease } from "@/lib/motion/easing";
import { menuItemReveal, menuStagger } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

const SECTION_IDS = navLinks.map((l) => l.sectionId);

export function Navbar() {
  const { isScrolled } = useScrollPosition(60);
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          "safe-top fixed inset-x-0 top-0 z-50 border-b transition-all duration-700",
          isScrolled
            ? "border-border/35 bg-background/50 py-2.5 backdrop-blur-xl md:py-3"
            : "border-border/15 bg-background/30 py-3 backdrop-blur-lg md:py-4"
        )}
      >
        <Container>
          <nav
            className={cn(
              "flex items-center justify-between transition-all duration-700",
              isScrolled ? "py-2 md:py-2.5" : "px-1 py-2"
            )}
            aria-label="Основная навигация"
          >
            <AnchorLink
              href={sectionLinks.home}
              className="relative z-10 flex shrink-0 items-center focus-visible:outline-none"
              aria-label={`${siteConfig.name} — на главную`}
              aria-current={activeSection === sections.home ? "page" : undefined}
            >
              <Image
                src="/images/logo-soho-lounge.png"
                alt={`${siteConfig.name} — логотип`}
                title={siteConfig.name}
                width={302}
                height={161}
                className={cn(
                  "w-auto object-contain transition-all duration-700",
                  isScrolled ? "h-12 md:h-14" : "h-16 md:h-20"
                )}
                priority
              />
            </AnchorLink>

            <ul className="hidden items-center gap-10 lg:flex" role="list">
              {navLinks.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <li key={link.href}>
                    <AnchorLink
                      href={link.href}
                      className={cn(
                        "group relative py-1 font-body text-[13px] font-light tracking-[0.06em] transition-colors duration-500",
                        isActive ? "text-foreground" : "text-muted hover:text-foreground"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px bg-accent-light/70 transition-all duration-500",
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        )}
                      />
                    </AnchorLink>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:block">
              <Button variant="primary" size="sm" asChild>
                <a href={`tel:${siteConfig.phones[0].tel}`}>Забронировать</a>
              </Button>
            </div>

            <button
              type="button"
              className="touch-target relative z-10 flex size-12 flex-col items-center justify-center gap-[5px] lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
            >
              <span
                className={cn(
                  "block h-px w-6 bg-foreground/80 transition-all duration-500",
                  isOpen && "translate-y-[6px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-foreground/80 transition-all duration-300",
                  isOpen && "scale-x-0 opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-foreground/80 transition-all duration-500",
                  isOpen && "-translate-y-[6px] -rotate-45"
                )}
              />
            </button>
          </nav>
        </Container>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: ease.luxury }}
            className="safe-top safe-bottom safe-x fixed inset-0 z-40 flex flex-col bg-background/95 backdrop-blur-3xl lg:hidden"
          >
            <Container className="flex flex-1 flex-col justify-center pb-8 pt-[calc(5rem+env(safe-area-inset-top,0px))]">
              <motion.ul
                variants={menuStagger}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1"
                role="list"
              >
                {navLinks.map((link, index) => (
                  <motion.li key={link.href} variants={menuItemReveal}>
                    <AnchorLink
                      href={link.href}
                      className="group flex min-h-14 items-baseline gap-4 py-2 font-display text-[clamp(2rem,9vw,3rem)] font-light leading-none text-foreground transition-colors duration-500 active:text-accent-light"
                      onClick={() => setIsOpen(false)}
                      aria-current={
                        activeSection === link.sectionId ? "page" : undefined
                      }
                    >
                      <span className="font-body text-[10px] font-light uppercase tracking-[0.2em] text-muted/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </AnchorLink>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-10 border-t border-border/50 pt-8">
                <Button variant="primary" size="lg" className="w-full" asChild>
                  <a
                    href={`tel:${siteConfig.phones[0].tel}`}
                    onClick={() => setIsOpen(false)}
                  >
                    Забронировать
                  </a>
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
