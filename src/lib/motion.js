/**
 * Shared Framer Motion presets.
 *
 * Restrained, slow, elegant easing — no bounce, no spin.
 * Framer Motion automatically respects `prefers-reduced-motion`
 * when combined with the <MotionConfig reducedMotion="user"> wrapper in App.jsx.
 */

const EASE_LUXE = [0.22, 1, 0.36, 1]

// Gentle rise + fade, used for most text/content reveals.
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: EASE_LUXE },
  },
}

// Soft fade with no movement — for delicate elements like eyebrow labels.
export const fade = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 1.4, ease: EASE_LUXE },
  },
}

// Smooth image entrance — slight scale settle, slow and cinematic.
export const imageReveal = {
  hidden: { opacity: 0, scale: 1.04 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.6, ease: EASE_LUXE },
  },
}

// Stagger container to cascade children gently.
export const stagger = (staggerChildren = 0.14, delayChildren = 0.1) => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
})

// Shared viewport config for scroll-triggered sections.
export const inViewOnce = { once: true, amount: 0.3 }

export { EASE_LUXE }
