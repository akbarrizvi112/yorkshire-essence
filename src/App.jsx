import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import DevelopmentStatus from './components/DevelopmentStatus'
import BrandStatement from './components/BrandStatement'
import SocialLinks from './components/SocialLinks'
import Footer from './components/Footer'

/**
 * Yorkshire Essence — Coming Soon experience.
 *
 * <MotionConfig reducedMotion="user"> makes every Framer Motion animation
 * honour the visitor's prefers-reduced-motion setting automatically.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2 focus:font-sans focus:text-xs focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to content
      </a>

      <Header />

      <main>
        <Hero />
        <DevelopmentStatus />
        <BrandStatement />
        <SocialLinks />
      </main>

      <Footer />
    </MotionConfig>
  )
}
