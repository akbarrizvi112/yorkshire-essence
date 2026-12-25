import { motion } from 'framer-motion'
import { fadeUp, fade, stagger, inViewOnce } from '../lib/motion'

/**
 * SECTION 04 — Brand Statement
 * A minimal editorial moment on a deep-brown canvas for dramatic contrast.
 */
export default function BrandStatement() {
  return (
    <section className="relative overflow-hidden bg-deep-brown bg-grain py-28 sm:py-36">
      {/* Warm light pooling from above */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_rgba(182,154,112,0.22),_transparent_60%)]"
        aria-hidden="true"
      />

      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="relative mx-auto max-w-3xl px-6 text-center sm:px-10"
      >
        <motion.span
          variants={fade}
          className="mx-auto mb-8 block h-px w-12 bg-gold/70"
          aria-hidden="true"
        />

        <motion.h2
          variants={fadeUp}
          className="font-serif text-4xl font-light leading-[1.12] text-ivory text-balance sm:text-5xl lg:text-6xl"
        >
          Fragrance Is More
          <br className="hidden sm:block" /> Than a{' '}
          <span className="italic text-gold">Scent.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-8 max-w-xl font-sans text-base font-light leading-relaxed text-ivory/70"
        >
          It is a feeling, a memory, and an expression of who you are. Yorkshire
          Essence is preparing to bring you an experience that celebrates just
          that.
        </motion.p>
      </motion.div>
    </section>
  )
}
