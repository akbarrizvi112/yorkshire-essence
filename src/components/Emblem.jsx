import logo from '../assets/logo.png'

/**
 * Emblem — the official Yorkshire Essence monogram crest (background removed).
 * Source asset: src/assets/logo.png
 */
export default function Emblem({ className = '' }) {
  return (
    <img
      src={logo}
      alt="Yorkshire Essence"
      className={className}
      draggable="false"
    />
  )
}
