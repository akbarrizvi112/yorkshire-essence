import { motion } from 'framer-motion'
import productImg from '../assets/hero-product.webp'

/**
 * Hero — pixel-faithful recreation of the Yorkshire Essence reference.
 *
 * The product photography (bottle, marble pedestal, blossoms, silk, window
 * light) is a real image extracted from the reference and feathered at its
 * edges. Everything else — the dark-brown interior, the window-light wash and
 * all typography — is rebuilt in HTML/CSS so the text stays crisp, selectable,
 * responsive and accessible.
 */

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
}
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } },
}
const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.4, ease: EASE } },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden"
      style={{ backgroundColor: '#1e1106' }}
    >
      {/* ── Background environment (decorative) ── */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Dark chocolate interior → warm light toward the product */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #1b0f06 0%, #251607 24%, #39271604 0%, #3a2616 42%, #5c4227 52%, #7c5a3a 58%, rgba(124,90,58,0) 66%)',
          }}
        />
        {/* Soft diagonal sunlight washing in from the upper centre */}
        <div
          className="absolute inset-0 opacity-[0.36] mix-blend-screen"
          style={{
            background:
              'linear-gradient(118deg, rgba(0,0,0,0) 34%, rgba(201,163,101,0.14) 46%, rgba(223,196,150,0.22) 53%, rgba(201,163,101,0.1) 60%, rgba(0,0,0,0) 72%)',
          }}
        />
        {/* Window-pane light bands */}
        <div
          className="absolute inset-y-0 left-[40%] right-[28%] opacity-[0.2] mix-blend-screen"
          style={{
            background:
              'repeating-linear-gradient(100deg, rgba(234,210,168,0.0) 0px, rgba(234,210,168,0.18) 24px, rgba(234,210,168,0.0) 70px)',
            maskImage:
              'radial-gradient(ellipse 60% 55% at 55% 22%, #000 0%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 60% 55% at 55% 22%, #000 0%, transparent 75%)',
          }}
        />
        {/* Top & bottom seating for header / tagline legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,11,5,0.55) 0%, rgba(20,11,5,0) 16%, rgba(20,11,5,0) 84%, rgba(20,11,5,0.6) 100%)',
          }}
        />
      </div>

      {/* ── Product photography ── */}
      <motion.img
        src={productImg}
        alt="Yorkshire Essence luxury fragrance — a transparent glass bottle of golden parfum on a marble pedestal, with white blossom and ivory silk in warm window light."
        fetchpriority="high"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        className="pointer-events-none absolute bottom-[6%] left-1/2 z-10 h-auto w-[80%] max-w-[360px] -translate-x-1/2 select-none object-contain sm:w-[64%] sm:max-w-[420px] md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:w-[56%] md:max-w-[560px] md:-translate-x-0 md:-translate-y-1/2 lg:top-[12.7%] lg:w-[43.75%] lg:max-w-none lg:translate-y-0"
      />

      {/* ── Foreground content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-20 flex min-h-[100svh] flex-col"
      >
        {/* Spacer for header height */}
        <div className="h-24 shrink-0 sm:h-28" />

        {/* Hero copy */}
        <div className="flex flex-1 items-start pt-[12vh] md:items-center md:pt-0">
          <div className="w-full max-w-content px-[6vw] sm:px-[6%] lg:mx-auto lg:px-[5%]">
            <div className="max-w-[760px] md:-translate-y-[2vh] lg:-translate-y-[7vh]">
              <motion.h1 className="font-serif uppercase leading-[1.02]">
                <motion.span
                  variants={rise}
                  className="block font-medium tracking-[0.04em] text-ivory"
                  style={{ fontSize: 'clamp(1.55rem, 3.4vw, 2.75rem)' }}
                >
                  A New Scent of
                </motion.span>
                <motion.span
                  variants={rise}
                  className="block whitespace-normal bg-gradient-to-r from-[#B9904E] via-[#D8BE86] to-[#C7A45F] bg-clip-text font-medium tracking-[0.015em] text-transparent sm:whitespace-nowrap"
                  style={{ fontSize: 'clamp(2.3rem, 5.6vw, 4.8rem)' }}
                >
                  Sophistication
                </motion.span>
              </motion.h1>

              <motion.p
                variants={rise}
                className="mt-2 whitespace-normal font-serif font-light uppercase leading-none tracking-[0.09em] text-ivory sm:whitespace-nowrap"
                style={{ fontSize: 'clamp(2.5rem, 6.1vw, 5.1rem)' }}
              >
                Coming Soon
              </motion.p>

              <motion.span
                variants={fade}
                className="mt-7 block h-px w-20 origin-left bg-gradient-to-r from-gold to-transparent sm:w-24"
              />

              <motion.p
                variants={rise}
                className="mt-6 max-w-md font-sans font-light leading-relaxed text-ivory/85"
                style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)' }}
              >
                A considered collection of fragrances.
                <br />
                Rooted in character. Made to be remembered.
              </motion.p>
            </div>
          </div>
        </div>

        {/* ── Bottom editorial tagline ── */}
        <motion.div
          variants={fade}
          className="relative z-20 flex items-center justify-center gap-4 px-6 pb-7 sm:pb-9"
        >
          <span className="h-px w-10 bg-gold/55 sm:w-20" aria-hidden="true" />
          <span className="whitespace-nowrap text-center font-sans text-[0.58rem] uppercase tracking-[0.3em] text-champagne sm:text-[0.72rem] sm:tracking-[0.42em]">
            Timeless. Distinctive. Yorkshire.
          </span>
          <span className="h-px w-10 bg-gold/55 sm:w-20" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </section>
  )
}
