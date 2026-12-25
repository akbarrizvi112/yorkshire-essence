/**
 * Wordmark — the Yorkshire Essence logotype.
 *
 * A refined typographic lockup used until a final brand logo asset is supplied.
 * To swap in a real logo, replace the markup below with an <img> pointing at
 * your asset in src/assets, keeping the same `aria-label`.
 */
export default function Wordmark({ className = '', small = false }) {
  return (
    <span
      className={`inline-flex flex-col leading-none ${className}`}
      aria-label="Yorkshire Essence"
    >
      <span
        className={`font-serif font-medium tracking-[0.12em] text-espresso ${
          small ? 'text-xl' : 'text-2xl sm:text-[1.7rem]'
        }`}
      >
        Yorkshire
      </span>
      <span
        className={`font-sans uppercase tracking-[0.42em] text-gold ${
          small ? 'text-[0.55rem] mt-1 ml-[2px]' : 'text-[0.62rem] mt-[6px] ml-[3px]'
        }`}
      >
        Essence
      </span>
    </span>
  )
}
