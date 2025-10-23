import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Menu } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false)
    // Small delay to ensure menu closes first
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 left-4 right-4 z-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="h-14 flex glass-effect bg-white/5 border-white/10 border rounded-full pr-3 pl-3 items-center justify-between">
          <div className="flex gap-2 items-center">
            <div className="w-8 h-8 flex bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-medium sf-pro-display">Azahruddin</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <button onClick={() => scrollToSection('hero')} className="text-white/70 hover:text-white transition-colors">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-white/70 hover:text-white transition-colors">About</button>
            <button onClick={() => scrollToSection('skills')} className="text-white/70 hover:text-white transition-colors">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="text-white/70 hover:text-white transition-colors">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white transition-colors">Contact</button>
          </nav>
          
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => window.open('https://github.com/azahruddin101', '_blank')}
              className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors"
            >
              GitHub
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 text-sm bg-white text-black rounded-full hover:bg-white/90 transition-all transform hover:scale-105"
            >
              Hire Me
            </button>
          </div>
          
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 glass-effect bg-white/10 border border-white/10 rounded-2xl p-4"
          >
            <nav className="flex flex-col gap-3">
              <button onClick={() => scrollToSection('hero')} className="text-white/70 hover:text-white transition-colors text-left">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-white/70 hover:text-white transition-colors text-left">About</button>
              <button onClick={() => scrollToSection('skills')} className="text-white/70 hover:text-white transition-colors text-left">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="text-white/70 hover:text-white transition-colors text-left">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white transition-colors text-left">Contact</button>
              <div className="border-t border-white/10 mt-2 pt-2">
                <button 
                  onClick={() => window.open('https://github.com/azahruddin101', '_blank')}
                  className="text-white/70 hover:text-white transition-colors text-left mb-2"
                >
                  GitHub
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-4 py-2 text-sm bg-white text-black rounded-full hover:bg-white/90 transition-all"
                >
                  Hire Me
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}

export default Header