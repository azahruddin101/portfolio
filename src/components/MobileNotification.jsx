import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Monitor, X } from 'lucide-react'

const MobileNotification = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Simple check: Show on mobile screens after a short delay
    const timer = setTimeout(() => {
      const isMobile = window.innerWidth < 1024
      setIsVisible(isMobile)
      console.log('Mobile notification:', { 
        windowWidth: window.innerWidth, 
        isMobile, 
        showing: isMobile 
      })
    }, 2000) // Show after 2 seconds

    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
          className="fixed bottom-6 left-4 right-4 z-50 md:left-6 md:right-6"
        >
          <div className="glass-effect bg-white/10 border border-white/20 rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className="flex-shrink-0 w-10 h-10 flex bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 rounded-xl items-center justify-center">
                <Monitor className="h-5 w-5 text-cyan-400" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white mb-1">
                  Enhanced Experience Available
                </p>
                <p className="text-xs text-white/60 leading-relaxed">
                  Open on large screen for enhanced IDE experience
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={handleDismiss}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4 text-white/60 hover:text-white" />
              </button>
            </div>

            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-blue-500/5 to-transparent rounded-2xl pointer-events-none" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileNotification
