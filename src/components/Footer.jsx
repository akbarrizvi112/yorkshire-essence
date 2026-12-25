import { Instagram } from 'lucide-react'
import Wordmark from './Wordmark'
import { BRAND } from '../brand'

/**
 * SECTION 06 — Footer
 * Understated and premium.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-champagne/70 bg-ivory">
      <div className="mx-auto flex max-w-content flex-col items-center gap-7 px-6 py-14 text-center sm:px-10">
        <Wordmark />

        <p className="font-serif text-base italic text-gold">
          {BRAND.tagline}
        </p>

        <a
          href={BRAND.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Yorkshire Essence on Instagram"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-espresso/70 transition-colors duration-500 ease-luxe hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>

        <p className="font-sans text-[0.68rem] uppercase tracking-[0.26em] text-espresso/55">
          A new experience is coming soon
        </p>

        <div className="mt-1 h-px w-16 bg-champagne" aria-hidden="true" />

        <p className="font-sans text-[0.68rem] tracking-wide text-espresso/45">
          © {year} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
