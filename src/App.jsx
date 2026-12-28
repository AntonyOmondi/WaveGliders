import { MotionConfig } from 'framer-motion'
import NavBar from './components/NavBar'
import HomePage from './components/HomePage'
import Programmes from './components/Programmes'
import Services from './components/Services'
import Packages from './components/Packages'
import TrainingVenues from './components/TrainingVenues'
import AboutUs from './components/AboutUs'
import Footer from './components/Footer'

function App() {
  return (
    // Respect the visitor's OS "reduce motion" setting for all animations.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-slate-900 focus:font-semibold"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <HomePage />
        <Programmes />
        <Services />
        <Packages />
        <TrainingVenues />
        <AboutUs />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
