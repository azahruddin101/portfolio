import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { User } from 'lucide-react'

const WelcomeScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Smooth progress animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 40)

    // Auto complete after 4 seconds
    const timer = setTimeout(() => {
      onComplete()
    }, 2000)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Same background as Hero section */}
      <div className="absolute inset-0 w-full h-full">
        {/* Light beam - matching Hero */}
        <motion.div 
          className="absolute top-0 w-px bg-gradient-to-b from-blue-400/50 via-cyan-400/30 to-transparent"
          style={{ 
            left: '50%',
            height: '100%',
            transform: 'translateX(-50%)',
            filter: 'blur(0.5px)',
            boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)'
          }}
          animate={{ 
            opacity: [0.7, 1, 0.8, 1, 0.7],
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Mouse reveal background - same as Hero */}
        <div 
          className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-500"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            maskImage: `radial-gradient(250px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent)`,
            WebkitMaskImage: `radial-gradient(250px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent)`,
            opacity: mousePosition.x > 0 ? '0.85' : '0'
          }}
        />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-black/40" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-4 max-w-4xl mx-auto">
        {/* Logo matching Header style */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
            delay: 0.2,
          }}
          className="mb-12"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 flex bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full items-center justify-center shadow-2xl">
              <User className="h-10 w-10 text-white" />
            </div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl font-medium sf-pro-display"
            >
              Azahruddin
            </motion.span>
          </div>
        </motion.div>

        {/* Welcome text matching Hero typography */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl sm:text-7xl lg:text-8xl sf-pro-display tracking-tight mb-6 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent font-light">
            Welcome
          </h1>
          <p className="text-lg font-normal text-white/60 max-w-md">
            Preparing your experience...
          </p>
        </motion.div>

        {/* Status badge matching Hero style */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="inline-flex items-center gap-3 px-4 py-2 glass-effect bg-white/5 border border-blue-500/20 rounded-full mb-8"
        >
          <motion.div 
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0.6, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <span className="text-sm text-white font-medium">Loading • {Math.round(progress)}%</span>
        </motion.div>

        {/* Minimal progress bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="w-80 max-w-full"
        >
          <div className="h-px bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
              style={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.3,
              }}
            >
              {/* Subtle glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 blur-sm opacity-50" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Minimal corner accents - matching your aesthetic */}
      <motion.div
        className="absolute top-8 left-8 w-24 h-24 border-l border-t border-cyan-400/20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      />
      <motion.div
        className="absolute bottom-8 right-8 w-24 h-24 border-r border-b border-blue-500/20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      />
    </motion.div>
  )
}

export default WelcomeScreen
