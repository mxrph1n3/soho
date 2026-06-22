"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { scrollRevealVariants } from "@/lib/motion/variants";
import { duration, ease } from "@/lib/motion/easing";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  variant?: "up" | "scale" | "left" | "right";
};

const liteVisible = {
  opacity: 1,
  y: 0,
  x: 0,
  scale: 1,
  filter: "blur(0px)",
  transition: { duration: duration.base, ease: ease.entrance },
};

const variantMap = {
  up: scrollRevealVariants,
  scale: {
    hidden: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
    visible: scrollRevealVariants.visible,
  },
  left: {
    hidden: { opacity: 0, x: -40, filter: "blur(6px)" },
    visible: scrollRevealVariants.visible,
  },
  right: {
    hidden: { opacity: 0, x: 40, filter: "blur(6px)" },
    visible: scrollRevealVariants.visible,
  },
};

const liteVariantMap = {
  up: {
    hidden: { opacity: 0, y: 16 },
    visible: liteVisible,
  },
  scale: {
    hidden: { opacity: 0, scale: 0.98 },
    visible: liteVisible,
  },
  left: {
    hidden: { opacity: 0, x: -16 },
    visible: liteVisible,
  },
  right: {
    hidden: { opacity: 0, x: 16 },
    visible: liteVisible,
  },
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  once = true,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isInView = useInView(ref, {
    once,
    margin: isMobile ? "-4% 0px" : "-8% 0px",
  });

  const variants = isMobile ? liteVariantMap[variant] : variantMap[variant];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay: isMobile ? delay * 0.5 : delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
