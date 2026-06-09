import type { Variants, TargetAndTransition, Transition } from "framer-motion";

// ─── Staggered container ───────────────────────────────────────
// Wrap a grid/list and use with child variants like fadeUp / fadeIn
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// ─── Fade + slide variants ─────────────────────────────────────

/** Fade in + slide up (30px) – most common entrance variant */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/** Fade in + slight slide up (15px) – for smaller elements */
export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/** Fade in only (no slide) */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/** Scale in (slight zoom) */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

// ─── Direction-based entrance (used by FadeIn component) ───────

export const directionVariants: Record<string, { x: number; y: number }> = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
  none: { x: 0, y: 0 },
};

// ─── Hover effect presets ──────────────────────────────────────

export const hover = {
  /** Slight scale-up (1.05×) — generic button/link */
  scale: { scale: 1.05, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Stronger scale-up (1.06×) with blue glow – primary CTA */
  scaleGlow: {
    scale: 1.06,
    boxShadow: "0 10px 40px rgba(37,99,235,0.35)",
    transition: { duration: 0.2 },
  } satisfies TargetAndTransition,
  /** Card lift (–6px) */
  cardLift: { y: -6, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Card small lift (–4px) */
  cardLiftSm: { y: -4, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Card large lift (–8px) */
  cardLiftLg: { y: -8, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Icon wiggle (scale + rotate) */
  iconWiggle: {
    scale: 1.15,
    rotate: [0, -5, 5, 0],
    transition: { duration: 0.3 },
  } satisfies TargetAndTransition,
  /** Heading subtle scale */
  heading: {
    scale: 1.02,
    transition: { type: "spring", stiffness: 300, damping: 10 } as Transition,
  } satisfies TargetAndTransition,
  /** Badge subtle scale */
  badge: { scale: 1.03, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Text subtle scale */
  text: { scale: 1.01, transition: { duration: 0.2 } } satisfies TargetAndTransition,
  /** Opacity fade (for overlays) */
  fadeOverlay: { opacity: 1, transition: { duration: 0.3 } } satisfies TargetAndTransition,
};

// ─── Tap effect presets ────────────────────────────────────────

export const tap = {
  sm: { scale: 0.97 } satisfies TargetAndTransition,
  md: { scale: 0.95 } satisfies TargetAndTransition,
};

// ─── Common transitions ────────────────────────────────────────

export const transition = {
  /** Smooth ease – used by FadeIn */
  smooth: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } as const,
  /** Quick hover/tap transition */
  fast: { duration: 0.2 } as const,
  /** Spring for playful elements */
  spring: { type: "spring" as const, stiffness: 300, damping: 10 },
};

// ─── Ambient / decorative animations ───────────────────────────

/** Gentle floating bob – for decorative orbs */
export const float = {
  animate: { y: [0, -15, 0] },
  transition: { repeat: Infinity, duration: 6, ease: "easeInOut" as const },
};

/** Slow float with delay – for paired orbs */
export const floatDelayed = {
  animate: { y: [0, 15, 0] },
  transition: { repeat: Infinity, duration: 8, ease: "easeInOut" as const, delay: 1 },
};

/** Pulsing scale – for live indicator dots */
export const pulse = {
  animate: { scale: [1, 1.3, 1] },
  transition: { repeat: Infinity, duration: 2, ease: "easeInOut" as const },
};

/** Animated background gradient shift */
export const gradientShift = {
  animate: { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] },
  transition: { repeat: Infinity, duration: 15, ease: "linear" as const },
};

/** Animated background gradient shift (slower) */
export const gradientShiftSlow = {
  animate: { backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] },
  transition: { repeat: Infinity, duration: 20, ease: "linear" as const },
};

/** Animated gradient shimmer for text */
export const shimmer = {
  animate: { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] },
  transition: { repeat: Infinity, duration: 6, ease: "linear" as const },
};

/** Arrow bounce animation (repeat X offset) */
export const arrowBounce = {
  animate: { x: [0, 4, 0] },
  transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" as const },
};
