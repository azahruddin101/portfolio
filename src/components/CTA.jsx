import { motion } from 'framer-motion'
import { Mail, Download, MessageCircle } from 'lucide-react'
import GlowButton from './GlowButton'

const CTA = () => {
  const handleDownloadCV = () => {
    // More robust download method for Netlify
    const link = document.createElement('a')
    link.href = '/Azahruddin.pdf'
    link.download = 'Azahruddin_Resume.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleEmailContact = () => {
    window.location.href = 'mailto:azahruddin@example.com?subject=Let\'s work together!'
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/yourphonenumber?text=Hi Azahruddin, I\'d like to discuss a project with you!', '_blank')
  }

  return (
    <section id="contact" className="pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-white/10 to-white/5 glass-effect border border-white/20 rounded-3xl p-16"
        >
          <h2 className="text-4xl sm:text-5xl sf-pro-display tracking-tight mb-6 font-light">
            Ready to build something amazing?
          </h2>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Let's collaborate and turn your ideas into powerful, user-friendly applications. Available for freelance projects and full-time opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <GlowButton onClick={handleEmailContact}>
              <Mail className="h-5 w-5 mr-2" />
              Get In Touch
            </GlowButton>
            <button 
              onClick={handleDownloadCV}
              className="px-8 py-4 border border-white/30 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center gap-2 justify-center"
            >
              <Download className="h-5 w-5" />
              Download Resume
            </button>
          </div>
          <div className="flex justify-center gap-4 mb-6">
            <ContactButton 
              onClick={handleWhatsApp}
              icon={MessageCircle}
              label="WhatsApp"
            />
            <ContactButton 
              onClick={() => window.open('https://github.com/azahruddin101', '_blank')}
              icon={() => (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
              )}
              label="GitHub"
            />
            <ContactButton 
              onClick={() => window.open('https://linkedin.com/in/azhar619', '_blank')}
              icon={() => (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                </svg>
              )}
              label="LinkedIn"
            />
          </div>
          <p className="text-sm text-white/40">
            📍 Based in Lucknow, India • Available for remote work worldwide
          </p>
        </motion.div>
      </div>
    </section>
  )
}

const ContactButton = ({ onClick, icon: Icon, label }) => {
  return (
    <button
      onClick={onClick}
      className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 group"
      title={label}
    >
      <Icon className="h-5 w-5 text-white/70 group-hover:text-white transition-colors" />
    </button>
  )
}

export default CTA