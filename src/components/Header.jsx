import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Emblem from './Emblem'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Header — transparent, over the hero.
 * Left: gold botanical emblem. Centre: "A NEW CHAPTER IN FRAGRANCE" between
 * thin rules. Right: a functional minimalist hamburger that opens a restrained
 * editorial overlay (no conventional navigation links — this is a teaser page).
 */
export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
        className="absolute inset-x-0 top-0 z-40"
      >
        <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-[5vw] py-5 sm:px-[5%] sm:py-6">
          {/* Left — emblem */}
          <a
            href="#top"
            aria-label="Yorkshire Essence — home"
            className="shrink-0"
          >
            <Emblem className="h-11 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:h-14" />
          </a>

          {/* Centre — rule · label · rule */}
          <div className="hidden flex-1 items-center justify-center gap-5 md:flex">
            <span className="h-px max-w-[160px] flex-1 bg-gradient-to-r from-transparent to-champagne/45" />
            <span className="whitespace-nowrap font-sans text-[0.62rem] uppercase tracking-[0.42em] text-champagne/90">
              A New Chapter in Fragrance
            </span>
            <span className="h-px max-w-[160px] flex-1 bg-gradient-to-l from-transparent to-champagne/45" />
          </div>

          {/* Right — hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="group flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[6px] text-champagne transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="block h-px w-7 bg-current transition-transform duration-300 ease-luxe group-hover:w-6" />
            <span className="block h-px w-7 bg-current" />
            <span className="block h-px w-7 bg-current transition-transform duration-300 ease-luxe group-hover:w-6" />
          </button>
        </div>
      </motion.header>

      {/* ── Minimal overlay ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
            style={{
              background:
                'radial-gradient(ellipse at center, #2c1c0e 0%, #160c05 100%)',
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Yorkshire Essence"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-[5vw] top-6 flex h-11 w-11 items-center justify-center text-champagne transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-[5%]"
            >
              <span className="absolute h-px w-7 rotate-45 bg-current" />
              <span className="absolute h-px w-7 -rotate-45 bg-current" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <Emblem className="h-24 w-auto sm:h-28" />
              <p className="mt-8 font-sans text-[0.62rem] uppercase tracking-[0.42em] text-champagne/80">
                A New Chapter in Fragrance
              </p>
              <h2
                className="mt-5 font-serif uppercase leading-tight tracking-[0.04em] text-ivory"
                style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)' }}
              >
                Coming Soon
              </h2>
              <span className="mt-8 block h-px w-16 bg-gold/60" />
              <p className="mt-8 font-sans text-[0.6rem] uppercase tracking-[0.34em] text-champagne/70 sm:text-[0.7rem] sm:tracking-[0.42em]">
                Timeless. Distinctive. Yorkshire.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
