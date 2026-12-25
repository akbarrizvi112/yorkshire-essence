import { motion } from 'framer-motion'
import { fadeUp, fade, stagger, inViewOnce } from '../lib/motion'

/**
 * SECTION 03 — Development Status
 * Anticipation without false promises: no percentages, no launch date.
 * A subtle animated gold line stands in for a progress bar.
 */
export default function DevelopmentStatus() {
  return (
    <section className="relative bg-ivory py-24 sm:py-32">
      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="mx-auto max-w-2xl px-6 text-center sm:px-10"
      >
        <motion.p
          variants={fade}
          className="font-sans text-[0.62rem] uppercase tracking-[0.34em] text-gold"
        >
          In Development
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mt-5 font-serif text-4xl font-light leading-tight text-espresso text-balance sm:text-5xl"
        >
          Something Worth Waiting For.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl font-sans text-[0.95rem] font-light leading-relaxed text-espresso/70"
        >
          Behind every beautiful fragrance is a story. We are bringing that story
          to life through an experience designed to celebrate the essence of
          Yorkshire Essence.
        </motion.p>

        {/* Animated decorative line — a refined, progress-inspired flourish */}
        <motion.div
          variants={fade}
          className="relative mx-auto mt-12 h-px w-56 overflow-hidden bg-champagne"
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-0 w-1/3 animate-gold-sweep bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
