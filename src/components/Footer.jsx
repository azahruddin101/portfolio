import { User, Twitter, Github, Linkedin, Mail, MapPin, Calendar } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-white/10 border-t pt-16 pb-16">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 flex bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-semibold sf-pro-display">Azahruddin Mohammad Hassan</span>
            </div>
            <p className="text-white/60 mb-6 max-w-md">
              Fullstack Developer specializing in React.js, Node.js, and modern web technologies. Passionate about creating exceptional user experiences and scalable applications.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-3 text-white/50">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Lucknow, India</span>
              </div>
              <div className="flex items-center gap-3 text-white/50">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">Available for projects</span>
              </div>
            </div>
            <div className="flex gap-4">
              <SocialButton 
                icon={Mail} 
                href="mailto:azahruddin@example.com"
                label="Email"
              />
              <SocialButton 
                icon={Github} 
                href="https://github.com/azahruddin101"
                label="GitHub"
              />
              <SocialButton 
                icon={Linkedin} 
                href="https://linkedin.com/in/azhar619"
                label="LinkedIn"
              />
            </div>
          </div>
          <div className='hidden lg:block'>
          
          <FooterColumn 
            title="Technical Skills"
            links={[
              { name: "React.js & JavaScript", href: "#skills" },
              { name: "Node.js & Express", href: "#skills" },
              { name: "MongoDB Database", href: "#skills" },
              { name: "Tailwind CSS & UI", href: "#skills" }
            ]}
          />
          </div>
          <div className='hidden lg:block'>
            <FooterColumn 
            title="Featured Projects"
            links={[
              { name: "Arsved.com", href: "#projects" },
              { name: "AI News Portal", href: "#projects" },
              { name: "Build My CV", href: "#projects" },
              { name: "View All Projects", href: "#projects" }
            ]}
          />
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm">© 2025 Azahruddin Mohammad Hassan. All rights reserved.</p>
          <div className="flex gap-6 text-white/40 text-sm mt-4 md:mt-0">
            <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">About</button>
            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Projects</button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

const SocialButton = ({ icon: Icon, href, label }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors group"
      title={label}
    >
      <Icon className="h-5 w-5 text-white/70 group-hover:text-white transition-colors" />
    </a>
  )
}

const FooterColumn = ({ title, links }) => {
  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.open(href, '_blank')
    }
  }

  return (
    <div>
      <h5 className="font-semibold mb-6">{title}</h5>
      <ul className="space-y-3 text-white/60">
        {links.map((link, index) => (
          <li key={index}>
            <button 
              onClick={() => handleLinkClick(link.href)}
              className="hover:text-white transition-colors text-left"
            >
              {link.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Footer