import { motion } from 'framer-motion'
import Wordmark from './Wordmark'
import { fade } from '../lib/motion'

/**
 * SECTION 01 — Brand Header
 * Minimal, elegant. Logo left, "Coming Soon" label right.
 */
export default function Header() {
  return (
    <motion.header
      variants={fade}
      initial="hidden"
      animate="show"
      className="absolute top-0 left-0 right-0 z-30"
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-6 sm:px-10 sm:py-8">
        <a href="#top" aria-label="Yorkshire Essence — home" className="shrink-0">
          <Wordmark small />
        </a>

        <span className="flex items-center gap-2 sm:gap-3">
          <span
            className="hidden h-px w-6 bg-gold/60 sm:block"
            aria-hidden="true"
          />
          <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-espresso/70 sm:text-[0.65rem]">
            Coming Soon
          </span>
        </span>
      </div>
    </motion.header>
  )
}
