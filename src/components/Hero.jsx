import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Monitor } from 'lucide-react'
import GlowButton from './GlowButton'

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="hero" className="max-w-full sm:px-6 lg:px-8 relative z-10 mr-auto ml-auto pt-40 pr-4 pl-4 pb-8">
      {/* Single clean light beam */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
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

        {/* Mouse reveal background */}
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
      </div>
      
      <div className="max-w-4xl text-left mt-10 mb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-full mb-8"
        >
          <div className="w-2 h-2 rounded-full animate-pulse bg-cyan-400"></div>
          <span className="text-sm font-medium">Available for Projects • Based in India</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl lg:text-7xl sf-pro-display tracking-tight mb-8 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent font-light"
        >
          Hi, I'm Azahruddin
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Fullstack Developer
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl leading-relaxed text-lg font-normal text-white/60 mb-12"
        >
          I craft beautiful, functional web experiences that solve real problems. 
          From healthcare platforms connecting thousands of patients with doctors, to AI-powered news portals—I transform ideas into production-ready applications using React, Node.js, and modern web technologies.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-start"
        >
          <GlowButton onClick={scrollToProjects}>
            <ArrowRight className="h-5 w-5" />
            View Projects
          </GlowButton>
          
          <button 
            onClick={() => {
              // More robust download method for Netlify
              const link = document.createElement('a')
              link.href = '/Azahruddin.pdf'
              link.download = 'Azahruddin_Resume.pdf'
              link.target = '_blank'
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
            }}
            className="hover:bg-white/30 transition-all flex gap-2 font-medium bg-[#000000] border-white/20 border rounded-full pt-4 pr-8 pb-4 pl-8 items-center"
          >
            <Monitor className="h-5 w-5" />
            Download Resume
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero