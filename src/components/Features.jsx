import { motion } from 'framer-motion'
import { Zap, Code, Palette, Database, Brain, Users } from 'lucide-react'

const Features = () => {
  const skills = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Expert in React.js, JavaScript ES6+, and modern frontend frameworks. Built 5+ enterprise applications serving 5000+ users."
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Proficient in Tailwind CSS, Material-UI, and responsive design. Creating beautiful, accessible interfaces with 22% faster rendering."
    },
    {
      icon: Database,
      title: "Backend & Database",
      description: "Strong foundation in Node.js, Express.js, and MySQL. Optimized database schemas for 15% faster query performance."
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Experience with Gemini API for intelligent features. Built AI-powered fact-checking system with 94% accuracy rate."
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Specialized in application performance tuning. Consistently achieve 22% improvement in rendering speed and user experience."
    },
    {
      icon: Users,
      title: "Full-Stack Solutions",
      description: "End-to-end development expertise. From concept to deployment, delivering complete solutions that scale and perform."
    }
  ]

  return (
    <section id="skills" className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl sf-pro-display tracking-tight mb-6 font-light"
          >
            Built for modern development.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-white/60 max-w-2xl mx-auto"
          >
            Every skill honed through real-world projects and a passion for creating exceptional digital experiences.
          </motion.p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} {...skill} delay={0.6 + (index * 0.2)} />
          ))}
        </div>
      </div>
    </section>
  )
}

const SkillCard = ({ icon: Icon, title, description, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="group hover:border-white/20 transition-all duration-500 bg-gradient-to-br from-white/5 to-transparent border-white/10 border rounded-3xl pt-8 pr-8 pb-8 pl-8"
    >
      <div className="w-10 h-10 flex bg-neutral-50/5 border-neutral-50/20 border rounded-xl backdrop-blur-md items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-all duration-500">
        <Icon className="h-6 w-6 text-white group-hover:text-cyan-400 transition-colors" />
      </div>
      <h3 className="text-xl font-semibold sf-pro-display mb-4">{title}</h3>
      <p className="text-white/60 leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default Features