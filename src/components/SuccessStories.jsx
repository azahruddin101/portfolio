import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Users, BarChart3, ArrowRight, Zap, Shield, Globe, Brain } from 'lucide-react'

// Project Screenshots
import arsvedImage from '../assets/projects/arsved.png'
import cnewsImage from '../assets/projects/cnews.png'
import cvbuilderImage from '../assets/projects/cvbuilder.png'

const SuccessStories = () => {
  return (
    <section id="projects" className="pt-32 pb-32">
      <div className="max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pr-4 pl-4">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl sf-pro-display tracking-tight mb-6 font-light"
          >
            My Featured Projects.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-white/60 max-w-2xl mx-auto"
          >
            Real-world applications built with modern technologies, serving thousands of users and solving complex business problems.
          </motion.p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            image={arsvedImage}
            icon={Globe}
            projectName="Arsved"
            type="Healthcare Technology Platform"
            title="Revolutionizing healthcare access"
            description="Innovative healthcare platform that simplifies booking appointments, telehealth services, and managing patient records. Connecting patients with 40+ dedicated doctors and providing seamless access to trusted healthcare professionals."
            tech={["React.js", "Node.js", "Express.js", "MySQL"]}
            link="https://arsved.com/"
            delay={0.6}
          />

          <ProjectCard
            image={cnewsImage}
            icon={Brain}
            projectName="C-News Bharat"
            type="AI-Powered News Platform"
            title="Stay informed, stay ahead"
            description="Trusted source for timely, accurate news across all categories. Features AI-powered content delivery, breaking news updates, and comprehensive coverage of Politics, Technology, Business, Sports, Entertainment, and Health. (Frontend Development)"
            tech={["React.js", "Tailwind CSS", "JavaScript"]}
            link="http://157.245.109.206:5155/ai-news/homepage"
            delay={0.8}
          />

          <ProjectCard
            image={cvbuilderImage}
            icon={Shield}
            projectName="BuildMyCV"
            type="Professional Resume Builder"
            title="Smart CV generation platform"
            description="Intelligent CV builder with multiple professional templates, real-time preview, and instant export options. Helps professionals create compelling resumes effortlessly with modern designs and ATS-friendly formats. (Frontend Development)"
            tech={["React.js", "Tailwind CSS", "JavaScript"]}
            link="https://www.buildmycv.in/"
            delay={1.0}
          />
        </div>

        {/* Personal Stats Section */}
        <PersonalStatsSection />
      </div>
    </section>
  )
}

const ProjectCard = ({ image, icon: Icon, projectName, type, title, description, tech, stats, link, delay }) => {
  return (
    <motion.a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="success-card bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all duration-500 block cursor-pointer"
    >
      <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-600/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent card-gradient"></div>
        <img src={image} alt={projectName} className="w-full h-full object-cover card-image group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute top-4 left-4">
          <div className="px-3 py-1 bg-black/50 glass-effect rounded-full text-xs font-medium">
            Live Project
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex bg-neutral-50/5 border-neutral-50/20 border rounded-xl backdrop-blur-md items-center justify-center">
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold sf-pro-display">{projectName}</h3>
              <p className="text-sm text-white/70">{type}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 card-content">
        <h4 className="text-xl font-semibold sf-pro-display mb-4">{title}</h4>
        <p className="text-white/60 mb-4 leading-relaxed">{description}</p>
        
        {/* Tech Stack */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-2">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {tech.map((technology, index) => (
              <span key={index} className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-white/80">
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Project Stats */}
        
      </div>
    </motion.a>
  )
}

const PersonalStatsSection = () => {
  const stats = [
    { value: 3, suffix: "", label: "Live Projects" },
    { value: 99.9, suffix: "%", label: "Client Satisfaction" },
    { value: 125, suffix: "K+", label: "Users Reached" },
    { value: 40, suffix: "+", label: "Healthcare Professionals" }
  ]

  return (
    <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <StatCounter key={index} {...stat} delay={index * 0.2} />
      ))}
    </div>
  )
}

const StatCounter = ({ value, suffix, label, delay }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView && !isVisible) {
      setIsVisible(true)
      const duration = 2000
      const startTime = Date.now()
      
      const updateCounter = () => {
        const now = Date.now()
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const current = value * easeOutQuart
        
        setCount(current)
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter)
        }
      }
      
      requestAnimationFrame(updateCounter)
    }
  }, [inView, isVisible, value])

  const formatNumber = (num) => {
    if (suffix === '%') {
      return num.toFixed(1)
    } else if (suffix.includes('K')) {
      return Math.floor(num)
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    } else {
      return Math.floor(num)
    }
  }

 
}

export default SuccessStories