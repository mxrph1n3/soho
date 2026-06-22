export {
  animation,
  breakpoints,
  colors,
  container,
  glass,
  grid,
  navLinks,
  radius,
  shadows,
  spacing,
  transitions,
  typography,
} from "./design-tokens";

export { cn } from "./utils";

export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
} as const;

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
} as const;

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
} as const;

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
} as const;

export const cardHoverTransition = {
  y: -6,
  transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
} as const;

export const imageZoomTransition = {
  scale: 1.06,
  transition: { duration: 8, ease: "linear" },
} as const;
