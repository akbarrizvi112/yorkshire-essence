/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Yorkshire Essence — palette extracted from the reference hero
        'dark-brown': '#352317',
        'deep-brown': '#4A3020',
        'warm-brown': '#6A4930',
        champagne: '#D8C19A',
        gold: '#C7A45F',
        ivory: '#F4EBDD',
        cream: '#E8D8BF',
        marble: '#C9B69B',
        espresso: '#30231E',
      },
      fontFamily: {
        // Elegant display serif for headlines
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // Refined, highly legible sans for supporting text
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.3em',
        wide: '0.18em',
      },
      maxWidth: {
        content: '1440px',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'gold-sweep': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'gold-sweep': 'gold-sweep 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
