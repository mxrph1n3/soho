/** Cinematic easing curves — no bounce, no cheap spring */
export const ease = {
  /** Primary luxury ease — slow start, smooth deceleration */
  luxury: [0.16, 1, 0.3, 1] as const,
  /** Soft entrance */
  entrance: [0.22, 1, 0.36, 1] as const,
  /** Exit / fade */
  exit: [0.4, 0, 0.2, 1] as const,
  /** Dramatic reveal */
  dramatic: [0.76, 0, 0.24, 1] as const,
  /** Linear for ambient loops */
  linear: [0, 0, 1, 1] as const,
} as const;

export const duration = {
  instant: 0.2,
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
  cinematic: 1.6,
  ambient: 8,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  wide: 0.14,
} as const;
