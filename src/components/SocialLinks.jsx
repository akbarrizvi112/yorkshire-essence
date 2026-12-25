import { motion } from 'framer-motion'
import { Instagram, ArrowUpRight } from 'lucide-react'
import { BRAND, instagramHandle } from '../brand'
import { fadeUp, fade, stagger, inViewOnce } from '../lib/motion'

/**
 * SECTION 05 — Social Connection
 * Elegant, minimal buttons. Instagram is primary; any additional official
 * links added to BRAND.social render automatically.
 */
export default function SocialLinks() {
  return (
    <section id="connect" className="relative bg-cream py-24 sm:py-32">
      <motion.div
        variants={stagger()}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="mx-auto max-w-xl px-6 text-center sm:px-10"
      >
        <motion.p
          variants={fade}
          className="font-sans text-[0.62rem] uppercase tracking-[0.34em] text-gold"
        >
          Join Us
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mt-5 font-serif text-4xl font-light text-espresso sm:text-5xl"
        >
          Stay Connected.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-md font-sans text-[0.95rem] font-light leading-relaxed text-espresso/70"
        >
          Follow Yorkshire Essence and be part of our journey as we prepare to
          unveil something special.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex justify-center">
          <a
            href={BRAND.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 rounded-full border border-gold/50 bg-ivory/60 px-8 py-4 backdrop-blur-sm transition-all duration-500 ease-luxe hover:border-gold hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Instagram
              className="h-5 w-5 text-gold transition-transform duration-500 ease-luxe group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="text-left">
              <span className="block font-sans text-[0.6rem] uppercase tracking-[0.26em] text-espresso/60">
                Instagram
              </span>
              <span className="block font-serif text-lg text-espresso">
                {instagramHandle()}
              </span>
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-espresso/50 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
