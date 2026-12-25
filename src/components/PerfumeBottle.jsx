/**
 * PerfumeBottle — a tasteful vector placeholder for the hero product shot.
 *
 * This stands in for real Yorkshire Essence bottle photography. When brand
 * photography is available, drop the image into src/assets and render it in
 * Hero.jsx in place of <PerfumeBottle />. The surrounding layout, lighting
 * atmosphere and animations are designed to flatter a real product shot too.
 */
export default function PerfumeBottle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 460"
      role="img"
      aria-label="Yorkshire Essence signature fragrance bottle"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Glass body gradient — warm champagne liquid catching light */}
        <linearGradient id="ye-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1EAE0" />
          <stop offset="0.45" stopColor="#E5D6C2" />
          <stop offset="1" stopColor="#CBB796" />
        </linearGradient>

        {/* Liquid fill */}
        <linearGradient id="ye-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8C3A1" />
          <stop offset="1" stopColor="#B69A70" />
        </linearGradient>

        {/* Gold cap */}
        <linearGradient id="ye-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8F7649" />
          <stop offset="0.5" stopColor="#C9AE82" />
          <stop offset="1" stopColor="#8F7649" />
        </linearGradient>

        {/* Soft specular highlight */}
        <linearGradient id="ye-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="ye-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#30231E" stopOpacity="0.28" />
          <stop offset="1" stopColor="#30231E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Grounding shadow */}
      <ellipse cx="160" cy="440" rx="104" ry="16" fill="url(#ye-shadow)" />

      {/* Cap */}
      <rect x="131" y="20" width="58" height="56" rx="5" fill="url(#ye-cap)" />
      {/* Collar */}
      <rect x="124" y="74" width="72" height="18" rx="3" fill="#B69A70" />
      <rect x="138" y="90" width="44" height="22" fill="#D8C3A1" />

      {/* Bottle body */}
      <rect
        x="70"
        y="108"
        width="180"
        height="300"
        rx="26"
        fill="url(#ye-glass)"
        stroke="#B69A70"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />

      {/* Liquid level */}
      <path
        d="M70 210 h180 v172 a26 26 0 0 1 -26 26 h-128 a26 26 0 0 1 -26 -26 z"
        fill="url(#ye-liquid)"
        fillOpacity="0.9"
      />

      {/* Specular highlight on glass */}
      <rect
        x="88"
        y="124"
        width="34"
        height="268"
        rx="17"
        fill="url(#ye-shine)"
      />

      {/* Engraved label frame */}
      <rect
        x="104"
        y="250"
        width="112"
        height="118"
        rx="4"
        fill="#F8F5EF"
        fillOpacity="0.82"
        stroke="#B69A70"
        strokeOpacity="0.5"
        strokeWidth="1"
      />

      {/* Label typography */}
      <text
        x="160"
        y="292"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="22"
        fontWeight="500"
        letterSpacing="1"
        fill="#30231E"
      >
        Yorkshire
      </text>
      <text
        x="160"
        y="314"
        textAnchor="middle"
        fontFamily="'DM Sans', sans-serif"
        fontSize="9"
        letterSpacing="5"
        fill="#B69A70"
      >
        ESSENCE
      </text>
      <line x1="132" y1="330" x2="188" y2="330" stroke="#B69A70" strokeOpacity="0.5" strokeWidth="1" />
      <text
        x="160"
        y="352"
        textAnchor="middle"
        fontFamily="'DM Sans', sans-serif"
        fontSize="7"
        letterSpacing="3"
        fill="#30231E"
        fillOpacity="0.6"
      >
        EAU DE PARFUM
      </text>
    </svg>
  )
}
