import { motion, useReducedMotion } from 'framer-motion'
import { Instagram, ArrowUpRight } from 'lucide-react'
import PerfumeBottle from './PerfumeBottle'
import { BRAND } from '../brand'
import { fadeUp, fade, imageReveal, stagger } from '../lib/motion'

/**
 * SECTION 02 — Main Hero
 * Split-screen luxury editorial: typography on the left, the product as the
 * hero visual on the right. Collapses to a centred, stacked composition on
 * smaller screens (not a scaled-down desktop layout).
 */
export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-grain"
    >
      {/* Cinematic atmosphere: layered warm light washes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-champagne/50" />
        <div className="absolute -right-1/4 top-0 h-[120%] w-[80%] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(229,214,194,0.9),_transparent_60%)] blur-2xl" />
        <div className="absolute -left-20 bottom-0 h-[60%] w-[50%] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(182,154,112,0.18),_transparent_65%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-content grid-cols-1 items-center gap-10 px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:py-32">
        {/* ── Text column ── */}
        <motion.div
          variants={stagger(0.16, 0.2)}
          initial="hidden"
          animate="show"
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.p
            variants={fade}
            className="font-sans text-[0.68rem] uppercase tracking-[0.34em] text-gold"
          >
            A New Fragrance Experience
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-[2.75rem] font-light leading-[1.04] tracking-tight text-espresso text-balance sm:text-6xl lg:text-7xl"
          >
            Something Beautiful
            <br />
            <span className="italic text-gold">Is Taking Shape.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-md font-sans text-[0.95rem] font-light leading-relaxed text-espresso/75 lg:mx-0"
          >
            We are carefully crafting a new digital home for Yorkshire Essence.
            A place where elegance, individuality, and the art of fragrance come
            together.
          </motion.p>

          {/* Status + tagline */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center gap-4 lg:items-start"
          >
            <span className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
              <span className="font-sans text-[0.62rem] uppercase tracking-[0.34em] text-espresso">
                Coming Soon
              </span>
              <span className="h-px w-8 bg-gold/70 lg:hidden" aria-hidden="true" />
            </span>
            <p className="font-serif text-xl italic text-espresso/80">
              {BRAND.tagline}
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div variants={fadeUp} className="mt-9">
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-espresso px-8 py-4 font-sans text-[0.72rem] uppercase tracking-[0.22em] text-ivory transition-all duration-500 ease-luxe hover:bg-deep-brown hover:tracking-[0.28em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Instagram
                className="h-4 w-4 text-gold transition-transform duration-500 ease-luxe group-hover:scale-110"
                aria-hidden="true"
              />
              Follow Our Journey
              <ArrowUpRight
                className="h-3.5 w-3.5 opacity-70 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* ── Product column ── */}
        <motion.div
          variants={imageReveal}
          initial="hidden"
          animate="show"
          className="order-1 flex justify-center lg:order-2"
        >
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -14, 0] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 7, ease: 'easeInOut', repeat: Infinity }
            }
            className="relative"
          >
            {/* Halo behind the bottle */}
            <div
              className="absolute left-1/2 top-1/2 -z-10 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(248,245,239,0.95),_rgba(229,214,194,0.35)_55%,_transparent_72%)] blur-xl"
              aria-hidden="true"
            />
            <PerfumeBottle className="h-[330px] w-auto drop-shadow-[0_30px_45px_rgba(48,35,30,0.18)] sm:h-[420px] lg:h-[500px]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="show"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 2.4, ease: 'easeInOut', repeat: Infinity }
          }
          className="h-10 w-px bg-gradient-to-b from-gold/70 to-transparent"
        />
      </motion.div>
    </section>
  )
}
