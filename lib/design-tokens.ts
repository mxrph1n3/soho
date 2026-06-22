export const colors = {
  background: "#09090B",
  backgroundSecondary: "#111214",
  card: "#17181C",
  foreground: "#F7F5F3",
  muted: "#B7B7B7",
  accent: "#C67B34",
  accentLight: "#DEA85D",
  border: "rgba(255, 255, 255, 0.08)",
  borderHover: "rgba(255, 255, 255, 0.14)",
} as const;

export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
  40: "10rem",
  48: "12rem",
  64: "16rem",
} as const;

export const radius = {
  sm: "0.375rem",
  md: "0.625rem",
  lg: "1rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "2rem",
  full: "9999px",
} as const;

export const shadows = {
  none: "none",
  soft: "0 4px 24px rgba(0, 0, 0, 0.24)",
  glow: "0 0 32px rgba(198, 123, 52, 0.18)",
  glowStrong: "0 0 48px rgba(198, 123, 52, 0.28)",
  card: "0 8px 32px rgba(0, 0, 0, 0.32)",
} as const;

export const breakpoints = {
  xs: 360,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1366,
  "3xl": 1440,
  "4xl": 1600,
  "5xl": 1920,
} as const;

export const container = {
  maxWidth: "1440px",
  padding: {
    mobile: "1.25rem",
    tablet: "2rem",
    desktop: "3rem",
  },
} as const;

export const grid = {
  columns: 12,
  gap: {
    mobile: "1rem",
    tablet: "1.5rem",
    desktop: "2rem",
  },
} as const;

export const transitions = {
  fast: "0.25s cubic-bezier(0.4, 0, 0.2, 1)",
  base: "0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "0.7s cubic-bezier(0.4, 0, 0.2, 1)",
  spring: "0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

export const glass = {
  background: "rgba(17, 18, 20, 0.55)",
  backgroundLight: "rgba(23, 24, 28, 0.45)",
  blur: "20px",
  blurStrong: "32px",
  border: "rgba(255, 255, 255, 0.08)",
} as const;

export const animation = {
  duration: {
    fast: 0.25,
    base: 0.5,
    slow: 0.7,
  },
  ease: [0.4, 0, 0.2, 1] as const,
  easeOut: [0, 0, 0.2, 1] as const,
  stagger: 0.08,
} as const;

export const typography = {
  fontDisplay: '"Cormorant Garamond", Georgia, serif',
  fontBody: '"Inter", system-ui, sans-serif',
  sizes: {
    hero: "clamp(3rem, 8vw, 6.5rem)",
    h1: "clamp(2.5rem, 5vw, 4.5rem)",
    h2: "clamp(2rem, 4vw, 3.5rem)",
    h3: "clamp(1.5rem, 3vw, 2.25rem)",
    h4: "clamp(1.25rem, 2vw, 1.75rem)",
    body: "1rem",
    bodyLg: "1.125rem",
    small: "0.875rem",
    caption: "0.75rem",
  },
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
  },
  tracking: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.08em",
    wider: "0.16em",
  },
  leading: {
    tight: 1.1,
    snug: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

/** @deprecated Use navLinks from @/lib/site-config */
export const navLinks = [
  { label: "Главная", href: "/" },
  { label: "О нас", href: "/about" },
  { label: "Галерея", href: "/gallery" },
  { label: "Меню", href: "/menu" },
  { label: "Контакты", href: "/contacts" },
] as const;
