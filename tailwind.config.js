/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Yorkshire Essence — centralized brand palette
        ivory: '#F8F5EF', // Warm Ivory
        champagne: '#E5D6C2', // Champagne Beige
        cream: '#F1EAE0', // Soft Cream
        gold: '#B69A70', // Muted Gold
        espresso: '#30231E', // Espresso Brown
        'deep-brown': '#211915', // Deep Brown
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
