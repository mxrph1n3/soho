"use client";

import { motion, useReducedMotion } from "framer-motion";
import { duration } from "@/lib/motion/easing";

type AboutBackgroundProps = {
  isActive?: boolean;
};

export function AboutBackground({ isActive = false }: AboutBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_40%,rgba(198,123,52,0.06)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_85%_65%,rgba(222,168,93,0.04)_0%,transparent_65%)]" />
      </div>
    );
  }

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: duration.slow, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 bg-background-secondary/30" />

      <motion.div
        className="absolute -left-[15%] top-[8%] h-[min(55vh,28rem)] w-[min(55vw,32rem)] rounded-full opacity-[0.09]"
        style={{
          background:
            "radial-gradient(circle, rgba(198,123,52,0.95) 0%, transparent 68%)",
        }}
        animate={{
          x: [0, 48, -24, 0],
          y: [0, -36, 24, 0],
          scale: [1, 1.1, 0.94, 1],
        }}
        transition={{
          duration: duration.ambient * 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -right-[10%] top-[35%] h-[min(42vh,22rem)] w-[min(42vw,26rem)] rounded-full opacity-[0.06]"
        style={{
          background:
            "radial-gradient(circle, rgba(222,168,93,0.9) 0%, transparent 65%)",
        }}
        animate={{
          x: [0, -40, 32, 0],
          y: [0, 28, -20, 0],
          scale: [1, 0.92, 1.06, 1],
        }}
        transition={{
          duration: duration.ambient * 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-[12%] left-[30%] h-[min(38vh,20rem)] w-[min(38vw,22rem)] rounded-full opacity-[0.05]"
        style={{
          background:
            "radial-gradient(circle, rgba(198,123,52,0.85) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 36, -28, 0],
          y: [0, -24, 16, 0],
        }}
        transition={{
          duration: duration.ambient * 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute inset-y-0 w-[40%] bg-gradient-to-r from-transparent via-accent/[0.07] to-transparent blur-3xl"
        animate={{ x: ["-120%", "320%"] }}
        transition={{
          duration: duration.ambient * 2,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 2,
        }}
      />

      <motion.div
        className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-accent/35 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          isActive
            ? { scaleX: 1, opacity: 1 }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: duration.slow, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      />

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0, transparent 47px, rgba(255,255,255,0.4) 47px, rgba(255,255,255,0.4) 48px)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/50" />
    </motion.div>
  );
}
