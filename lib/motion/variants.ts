import { duration, ease, stagger } from "./easing";

export const maskRevealUp = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: duration.cinematic, ease: ease.luxury },
  },
};

export const maskRevealDown = {
  hidden: { y: "-110%" },
  visible: {
    y: "0%",
    transition: { duration: duration.cinematic, ease: ease.luxury },
  },
};

export const blurReveal = {
  hidden: { opacity: 0, filter: "blur(16px)", y: 32 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: duration.slow, ease: ease.entrance },
  },
};

export const scaleReveal = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.cinematic, ease: ease.luxury },
  },
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -48, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: duration.slow, ease: ease.entrance },
  },
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 48, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: duration.slow, ease: ease.entrance },
  },
};

export const fadeOnly = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.base, ease: ease.exit },
  },
};

export const lineExpand = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: duration.slow, ease: ease.luxury },
  },
};

export const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.wide,
      delayChildren: 0.35,
    },
  },
};

export const menuStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

export const menuItemReveal = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.base, ease: ease.luxury },
  },
};

export const scrollRevealVariants = {
  hidden: { opacity: 0, y: 56, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.slow, ease: ease.entrance },
  },
};

export const imageReveal = {
  hidden: { scale: 1.12, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: duration.cinematic, ease: ease.luxury },
  },
};
