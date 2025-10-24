import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

// Components
import Header from './components/Header'
import Hero from './components/Hero'
import IDESection from './components/IDESection'
import SuccessStories from './components/SuccessStories'
import Features from './components/Features'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WelcomeScreen from './components/WelcomeScreen'
import MobileNotification from './components/MobileNotification'

function App() {
  const [showWelcome, setShowWelcome] = useState(true)

  const handleWelcomeComplete = () => {
    setShowWelcome(false)
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen key="welcome" onComplete={handleWelcomeComplete} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <div className="min-h-full overflow-x-hidden text-white bg-black">
          {/* Spline Background Container */}
          <div className="spline-container absolute top-0 w-full h-[900px] -z-10">
            <div style={{ width: 'full', height: '900px' }}>
              {/* Placeholder for Spline/3D background */}
              <div className="w-full h-full bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-black/40"></div>
            </div>
          </div>

          <Header />
          <Hero />
          <IDESection />
          <SuccessStories />
          <Features />
          <CTA />
          <Footer />

          {/* Mobile Notification */}
          <MobileNotification />
        </div>
      )}
    </>
  )
}

export default App
