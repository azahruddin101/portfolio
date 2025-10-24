import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Folder, 
  FileCode, 
  FileText,
  Server, 
  Database, 
  Settings, 
  X, 
  Plus, 
  Terminal, 
  Eye, 
  ExternalLink, 
  Play, 
  Share,
  Star,
  GitBranch,
  ChevronRight,
  ChevronDown
} from 'lucide-react'

const IDESection = () => {
  const [currentLine, setCurrentLine] = useState(0)
  const [activeFile, setActiveFile] = useState('React.jsx')
  const [openFolders, setOpenFolders] = useState(['azahruddin-skills', 'frontend'])
  const [openTabs, setOpenTabs] = useState(['React.jsx'])
  const [skills, setSkills] = useState([])
  const [fileContents, setFileContents] = useState({})
  const [loading, setLoading] = useState(true)

  // Fetch skills from API
  useEffect(() => {
    loadStaticSkills()
  }, [])

  const loadStaticSkills = () => {
    const staticSkills = [
      {
        fileName: 'React.jsx',
        category: 'frontend',
        content: `import React from 'react'
import { motion } from 'framer-motion'

const MySkills = () => {
  return (
    <div className="skills-container">
      <h2>Frontend Development</h2>
      <ul>
        <li>⚛️ React.js - Building dynamic UIs</li>
        <li>🎨 Tailwind CSS - Utility-first styling</li>
        <li>📱 Responsive Design</li>
        <li>🎭 Framer Motion - Animations</li>
      </ul>
    </div>
  )
}

export default MySkills`
      },
      {
        fileName: 'JavaScript.js',
        category: 'frontend',
        content: `// JavaScript Expertise
const skills = {
  es6Plus: true,
  async: 'await',
  frameworks: ['React', 'Vue', 'Next.js'],
  
  modernJS() {
    return 'Arrow functions, destructuring, spread operator'
  },
  
  async fetchData() {
    const response = await fetch('/api/data')
    return response.json()
  }
}

export default skills`
      },
      {
        fileName: 'TailwindCSS.css',
        category: 'frontend',
        content: `/* Tailwind CSS Skills */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom utility classes */
.glass-effect {
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.gradient-text {
  @apply bg-gradient-to-r from-cyan-400 to-blue-500;
  @apply bg-clip-text text-transparent;
}`
      },
      {
        fileName: 'HTML5.html',
        category: 'frontend',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Semantic HTML5</title>
</head>
<body>
  <header>
    <nav><!-- Navigation --></nav>
  </header>
  
  <main>
    <section>
      <article>
        <!-- Content with semantic tags -->
      </article>
    </section>
  </main>
  
  <footer>
    <!-- Footer content -->
  </footer>
</body>
</html>`
      },
      {
        fileName: 'CSS3.css',
        category: 'frontend',
        content: `/* CSS3 Advanced Features */
:root {
  --primary-color: #3b82f6;
  --secondary-color: #06b6d4;
}

.modern-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.glass-card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  transition: transform 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-8px);
}`
      },
      {
        fileName: 'MaterialUI.jsx',
        category: 'frontend',
        content: `import React from 'react'
import { Button, Card, CardContent } from '@mui/material'
import { styled } from '@mui/material/styles'

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  borderRadius: theme.spacing(2),
}))

const MyComponent = () => {
  return (
    <StyledCard>
      <CardContent>
        <Button variant="contained" color="primary">
          Material-UI Components
        </Button>
      </CardContent>
    </StyledCard>
  )
}

export default MyComponent`
      },
      {
        fileName: 'FramerMotion.jsx',
        category: 'frontend',
        content: `import { motion } from 'framer-motion'

const AnimatedComponent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <h2>Smooth Animations</h2>
      <p>Creating engaging user experiences</p>
    </motion.div>
  )
}

export default AnimatedComponent`
      },
      {
        fileName: 'Node.js',
        category: 'backend',
        content: `// Node.js & Express Backend
const express = require('express')
const app = express()

// Middleware
app.use(express.json())
app.use(cors())

// RESTful API endpoints
app.get('/api/skills', (req, res) => {
  res.json({ 
    success: true, 
    data: skills 
  })
})

app.post('/api/projects', (req, res) => {
  // Create new project
  res.status(201).json({ success: true })
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})`
      },
      {
        fileName: 'MongoDB.js',
        category: 'backend',
        content: `// MongoDB Database Skills
const mongoose = require('mongoose')

// Schema definition
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  technologies: [String],
  githubUrl: String,
  liveUrl: String,
  createdAt: { type: Date, default: Date.now }
})

const Project = mongoose.model('Project', ProjectSchema)

// Database operations
async function getProjects() {
  return await Project.find().sort({ createdAt: -1 })
}

module.exports = { Project, getProjects }`
      },
      {
        fileName: 'Express.js',
        category: 'backend',
        content: `// Express.js API Routes
const express = require('express')
const router = express.Router()

// Middleware
router.use(express.json())

// GET all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find()
    res.json(items)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST new item
router.post('/', async (req, res) => {
  try {
    const item = new Item(req.body)
    await item.save()
    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

module.exports = router`
      },
      {
        fileName: 'Git.md',
        category: 'tools',
        content: `# Git Version Control

## Common Commands
\`\`\`bash
git init
git add .
git commit -m "message"
git push origin main
\`\`\`

## Branching
\`\`\`bash
git checkout -b feature-branch
git merge feature-branch
\`\`\`

## Workflow
- Feature branches
- Pull requests
- Code reviews
- Continuous integration`
      },
      {
        fileName: 'about.md',
        category: 'tools',
        content: `# About My Skills

## Frontend Technologies
- React.js for building modern UIs
- Tailwind CSS for rapid styling
- Framer Motion for smooth animations
- Material-UI components
- Responsive design principles

## Backend Technologies
- Node.js & Express.js
- MongoDB database
- RESTful API design
- Authentication & Authorization

## Tools & Workflow
- Git version control
- VS Code
- Postman for API testing
- Deployment on Vercel/Netlify`
      },
      {
        fileName: 'experience.json',
        category: 'tools',
        content: `{
  "experience": [
    {
      "role": "Fullstack Developer",
      "description": "Building scalable web applications",
      "technologies": [
        "React",
        "Node.js",
        "MongoDB",
        "Tailwind CSS"
      ]
    }
  ],
  "projects": [
    {
      "name": "Healthcare Platform",
      "description": "Connecting patients with doctors",
      "tech": ["React", "Express", "MongoDB"]
    },
    {
      "name": "AI News Portal",
      "description": "AI-powered news aggregation",
      "tech": ["React", "Next.js", "OpenAI"]
    }
  ]
}`
      },
      {
        fileName: 'project.json',
        category: 'tools',
        content: `{
  "name": "azahruddin-portfolio",
  "version": "1.0.0",
  "description": "Personal portfolio website",
  "dependencies": {
    "react": "^18.2.0",
    "framer-motion": "^10.0.0",
    "tailwindcss": "^3.3.0",
    "lucide-react": "^0.263.1"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}`
      }
    ]

    setSkills(staticSkills)
    
    const contents = {}
    staticSkills.forEach(skill => {
      contents[skill.fileName] = skill.content
    })
    setFileContents(contents)

    if (staticSkills.length > 0) {
      setActiveFile(staticSkills[0].fileName)
      setOpenTabs([staticSkills[0].fileName])
    }
    
    setLoading(false)
  }

  // Toggle folder open/closed state
  const toggleFolder = (folderName) => {
    setOpenFolders(prev => 
      prev.includes(folderName)
        ? prev.filter(name => name !== folderName)
        : [...prev, folderName]
    )
  }

  // Build file system structure from skills
  const buildFileSystem = () => {
    const categories = {
      frontend: [],
      backend: [],
      tools: [],
      other: []
    }

    skills.forEach(skill => {
      const category = skill.category || 'other'
      if (categories[category]) {
        categories[category].push({ name: skill.fileName, type: 'file' })
      }
    })

    const children = []
    Object.entries(categories).forEach(([category, files]) => {
      if (files.length > 0) {
        children.push({
          name: category,
          type: 'folder',
          children: files
        })
      }
    })

    return [
      {
        name: 'azahruddin-skills',
        type: 'folder',
        children
      }
    ]
  }

  const fileSystem = skills.length > 0 ? buildFileSystem() : [
    {
      name: 'azahruddin-skills',
      type: 'folder',
      children: [
        {
          name: 'frontend',
          type: 'folder',
          children: [
            { name: 'React.jsx', type: 'file' },
            { name: 'JavaScript.js', type: 'file' },
            { name: 'TailwindCSS.css', type: 'file' },
            { name: 'HTML5.html', type: 'file' },
            { name: 'CSS3.css', type: 'file' },
            { name: 'MaterialUI.jsx', type: 'file' },
            { name: 'FramerMotion.jsx', type: 'file' }
          ]
        },
        {
          name: 'backend',
          type: 'folder',
          children: [
            { name: 'Node.js', type: 'file' },
            { name: 'Express.js', type: 'file' },
            { name: 'MongoDB', type: 'file' },
            { name: 'MySQL.sql', type: 'file' },
            { name: 'REST-APIs.js', type: 'file' }
          ]
        },
        {
          name: 'tools',
          type: 'folder',
          children: [
            { name: 'VSCode.md', type: 'file' },
            { name: 'Git.md', type: 'file' },
            { name: 'GitHub.md', type: 'file' },
            { name: 'Render.md', type: 'file' },
            { name: 'Netlify.md', type: 'file' },
            { name: 'Gemini-API.js', type: 'file' }
          ]
        },
        { name: 'about.md', type: 'file' },
        { name: 'experience.json', type: 'file' },
        { name: 'projects.json', type: 'file' }
      ]
    }
  ]

  // Fallback default content if API hasn't loaded
  const defaultFileContents = {
    'React.jsx': [
      { line: 1, content: "// React.js - The Library I Love ⚛️", delay: 0 },
      { line: 2, content: "import React, { useState, useEffect } from 'react'", delay: 500 },
      { line: 3, content: "", delay: 800 },
      { line: 4, content: "// 🎯 My React.js Expertise:", delay: 1000 },
      { line: 5, content: "// ✓ Component-based Architecture", delay: 1300 },
      { line: 6, content: "// ✓ Hooks & State Management", delay: 1600 },
      { line: 7, content: "// ✓ Performance Optimization (22% faster)", delay: 1900 },
      { line: 8, content: "// ✓ 5+ Enterprise Applications Built", delay: 2200 },
      { line: 9, content: "", delay: 2400 },
      { line: 10, content: "// 🔥 Fun Fact:", delay: 2600 },
      { line: 11, content: "// React was created by Jordan Walke at Facebook", delay: 2900 },
      { line: 12, content: "// and is now used by Netflix, Uber, Instagram!", delay: 3200 }
    ],
    'JavaScript.js': [
      { line: 1, content: "// JavaScript - The Language of the Web 🌐", delay: 0 },
      { line: 2, content: "const azahruddin = {", delay: 500 },
      { line: 3, content: "  jsExperience: '3+ years',", delay: 800 },
      { line: 4, content: "  expertise: ['ES6+', 'Async/Await', 'DOM APIs'],", delay: 1100 },
      { line: 5, content: "  projects: 'Built dynamic UIs for 5000+ users'", delay: 1400 },
      { line: 6, content: "}", delay: 1700 },
      { line: 7, content: "", delay: 1900 },
      { line: 8, content: "// 🚀 Performance Achievement:", delay: 2100 },
      { line: 9, content: "// Optimized JS code for 22% faster rendering", delay: 2400 },
      { line: 10, content: "", delay: 2600 },
      { line: 11, content: "// 💡 Fun Fact:", delay: 2800 },
      { line: 12, content: "// JS was created in just 10 days by Brendan Eich!", delay: 3100 }
    ],
    'TailwindCSS.css': [
      { line: 1, content: "/* Tailwind CSS - Utility-First Magic 🎨 */", delay: 0 },
      { line: 2, content: "@tailwind base;", delay: 500 },
      { line: 3, content: "@tailwind components;", delay: 800 },
      { line: 4, content: "@tailwind utilities;", delay: 1100 },
      { line: 5, content: "", delay: 1300 },
      { line: 6, content: "/* 🎯 Why I love Tailwind:", delay: 1500 },
      { line: 7, content: "   ✓ Rapid prototyping", delay: 1800 },
      { line: 8, content: "   ✓ Consistent design system", delay: 2100 },
      { line: 9, content: "   ✓ Mobile-first responsive design", delay: 2400 },
      { line: 10, content: "   ✓ Used in all my 5+ projects */", delay: 2700 },
      { line: 11, content: "", delay: 2900 },
      { line: 12, content: "/* 🔥 Fun Fact: Created by Adam Wathan */", delay: 3100 }
    ],
    'HTML5.html': [
      { line: 1, content: "<!DOCTYPE html> <!-- HTML5 - Foundation of Web 🌐 -->", delay: 0 },
      { line: 2, content: "<html lang='en'>", delay: 500 },
      { line: 3, content: "<head>", delay: 800 },
      { line: 4, content: "  <meta charset='UTF-8'>", delay: 1100 },
      { line: 5, content: "  <meta name='viewport' content='width=device-width'>", delay: 1400 },
      { line: 6, content: "  <title>Azahruddin's Portfolio</title>", delay: 1700 },
      { line: 7, content: "</head>", delay: 2000 },
      { line: 8, content: "", delay: 2200 },
      { line: 9, content: "<!-- 🎯 My HTML5 Expertise:", delay: 2400 },
      { line: 10, content: "     ✓ Semantic markup for better SEO", delay: 2700 },
      { line: 11, content: "     ✓ Accessibility standards (WCAG)", delay: 3000 },
      { line: 12, content: "     ✓ Modern APIs & Web Components -->", delay: 3300 }
    ],
    'CSS3.css': [
      { line: 1, content: "/* CSS3 - Styling Master 🎨 */", delay: 0 },
      { line: 2, content: ".azahruddin-portfolio {", delay: 500 },
      { line: 3, content: "  display: grid;", delay: 800 },
      { line: 4, content: "  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));", delay: 1100 },
      { line: 5, content: "  gap: 2rem;", delay: 1400 },
      { line: 6, content: "  animation: fadeInUp 0.6s ease-out;", delay: 1700 },
      { line: 7, content: "}", delay: 2000 },
      { line: 8, content: "", delay: 2200 },
      { line: 9, content: "/* 🎯 CSS3 Skills:", delay: 2400 },
      { line: 10, content: "   ✓ Flexbox & Grid layouts", delay: 2700 },
      { line: 11, content: "   ✓ Animations & Transitions", delay: 3000 },
      { line: 12, content: "   ✓ Responsive design patterns */", delay: 3300 }
    ],
    'MaterialUI.jsx': [
      { line: 1, content: "// Material-UI - Google's Design System 🎨", delay: 0 },
      { line: 2, content: "import { Button, TextField, Card } from '@mui/material'", delay: 500 },
      { line: 3, content: "import { styled } from '@mui/material/styles'", delay: 800 },
      { line: 4, content: "", delay: 1000 },
      { line: 5, content: "// 🎯 Material-UI Expertise:", delay: 1200 },
      { line: 6, content: "// ✓ Custom theme creation", delay: 1500 },
      { line: 7, content: "// ✓ Component customization", delay: 1800 },
      { line: 8, content: "// ✓ Responsive breakpoints", delay: 2100 },
      { line: 9, content: "// ✓ Used in enterprise applications", delay: 2400 },
      { line: 10, content: "", delay: 2600 },
      { line: 11, content: "// 💡 Fun Fact:", delay: 2800 },
      { line: 12, content: "// MUI is used by NASA, Unity, and Netflix!", delay: 3100 }
    ],
    'FramerMotion.jsx': [
      { line: 1, content: "// Framer Motion - Animation Library ⚡", delay: 0 },
      { line: 2, content: "import { motion, useAnimation } from 'framer-motion'", delay: 500 },
      { line: 3, content: "", delay: 800 },
      { line: 4, content: "const AnimatedComponent = () => {", delay: 1000 },
      { line: 5, content: "  return (", delay: 1300 },
      { line: 6, content: "    <motion.div", delay: 1600 },
      { line: 7, content: "      initial={{ opacity: 0, y: 50 }}", delay: 1900 },
      { line: 8, content: "      animate={{ opacity: 1, y: 0 }}", delay: 2200 },
      { line: 9, content: "      transition={{ duration: 0.6 }}", delay: 2500 },
      { line: 10, content: "    >", delay: 2800 },
      { line: 11, content: "      Smooth animations everywhere! 🚀", delay: 3100 },
      { line: 12, content: "    </motion.div>", delay: 3400 }
    ],
    'Node.js': [
      { line: 1, content: "// Node.js - JavaScript Runtime 🟢", delay: 0 },
      { line: 2, content: "const express = require('express')", delay: 500 },
      { line: 3, content: "const app = express()", delay: 800 },
      { line: 4, content: "", delay: 1000 },
      { line: 5, content: "// 🎯 My Node.js Skills:", delay: 1200 },
      { line: 6, content: "// ✓ RESTful API Development", delay: 1500 },
      { line: 7, content: "// ✓ Express.js Framework", delay: 1800 },
      { line: 8, content: "// ✓ Database Integration (MySQL)", delay: 2100 },
      { line: 9, content: "// ✓ Server-side logic for enterprise apps", delay: 2400 },
      { line: 10, content: "", delay: 2600 },
      { line: 11, content: "// 💡 Fun Fact:", delay: 2800 },
      { line: 12, content: "// Node.js can handle 10,000+ concurrent connections!", delay: 3100 }
    ],
    'Express.js': [
      { line: 1, content: "// Express.js - Fast Web Framework 🚀", delay: 0 },
      { line: 2, content: "const express = require('express')", delay: 500 },
      { line: 3, content: "const cors = require('cors')", delay: 800 },
      { line: 4, content: "const app = express()", delay: 1100 },
      { line: 5, content: "", delay: 1300 },
      { line: 6, content: "// 🎯 Express.js Skills:", delay: 1500 },
      { line: 7, content: "// ✓ RESTful API development", delay: 1800 },
      { line: 8, content: "// ✓ Middleware implementation", delay: 2100 },
      { line: 9, content: "// ✓ Authentication & authorization", delay: 2400 },
      { line: 10, content: "// ✓ Built APIs for 5+ projects", delay: 2700 },
      { line: 11, content: "", delay: 2900 },
      { line: 12, content: "app.listen(3000, () => console.log('Server ready!'))", delay: 3200 }
    ],
    'MongoDB': [
  { line: 1, content: "// MongoDB - NoSQL Database 💾", delay: 0 },
  { line: 2, content: "const mongoose = require('mongoose')", delay: 500 },
  { line: 3, content: "", delay: 800 },
  { line: 4, content: "// ⚙️ MongoDB Connection Setup:", delay: 1000 },
  { line: 5, content: "mongoose.connect('mongodb://localhost:27017/myDB')", delay: 1300 },
  { line: 6, content: "  .then(() => console.log('MongoDB connected ✅'))", delay: 1600 },
  { line: 7, content: "  .catch(err => console.error('Connection error ❌', err))", delay: 1900 },
  { line: 8, content: "", delay: 2100 },
  { line: 9, content: "// 🎯 MongoDB Skills:", delay: 2300 },
  { line: 10, content: "// ✓ Schema & model design", delay: 2600 },
  { line: 11, content: "// ✓ CRUD operations", delay: 2900 },
  { line: 12, content: "// ✓ Aggregation pipelines", delay: 3200 },
  { line: 13, content: "// ✓ Mongoose ORM expertise", delay: 3500 },
  { line: 14, content: "// ✓ Integrated in 5+ Node.js projects", delay: 3800 }
],

    'MySQL.sql': [
      { line: 1, content: "-- MySQL - My Database of Choice 🗄️", delay: 0 },
      { line: 2, content: "SELECT * FROM azahruddin_skills", delay: 500 },
      { line: 3, content: "WHERE experience = 'Database Design';", delay: 800 },
      { line: 4, content: "", delay: 1000 },
      { line: 5, content: "-- 🎯 MySQL Achievements:", delay: 1200 },
      { line: 6, content: "-- ✓ Optimized schemas for 15% faster queries", delay: 1500 },
      { line: 7, content: "-- ✓ Built Pharmacy Management System", delay: 1800 },
      { line: 8, content: "-- ✓ Handled data for 5000+ users", delay: 2100 },
      { line: 9, content: "", delay: 2300 },
      { line: 10, content: "-- 💡 Fun Fact:", delay: 2500 },
      { line: 11, content: "-- MySQL was named after co-founder's daughter 'My'!", delay: 2800 }
    ],
    'REST-APIs.js': [
      { line: 1, content: "// REST APIs - Backend Communication 🔗", delay: 0 },
      { line: 2, content: "const apiEndpoints = {", delay: 500 },
      { line: 3, content: "  users: '/api/users',", delay: 800 },
      { line: 4, content: "  projects: '/api/projects',", delay: 1100 },
      { line: 5, content: "  analytics: '/api/analytics'", delay: 1400 },
      { line: 6, content: "}", delay: 1700 },
      { line: 7, content: "", delay: 1900 },
      { line: 8, content: "// 🎯 REST API Expertise:", delay: 2100 },
      { line: 9, content: "// ✓ CRUD operations", delay: 2400 },
      { line: 10, content: "// ✓ Status code management", delay: 2700 },
      { line: 11, content: "// ✓ Data validation & sanitization", delay: 3000 },
      { line: 12, content: "// ✓ Built scalable endpoints", delay: 3300 }
    ],
    'VSCode.md': [
      { line: 1, content: "# Visual Studio Code - My IDE of Choice ⚙️", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## Why VS Code?", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "🎯 **Extensions I Use:**", delay: 1400 },
      { line: 6, content: "- ES7+ React/Redux Snippets", delay: 1700 },
      { line: 7, content: "- Auto Rename Tag", delay: 2000 },
      { line: 8, content: "- GitLens for version control", delay: 2300 },
      { line: 9, content: "- Prettier for code formatting", delay: 2600 },
      { line: 10, content: "", delay: 2800 },
      { line: 11, content: "⚡ **Productivity:** 40% faster development", delay: 3000 },
      { line: 12, content: "🔥 **Fun Fact:** VS Code has 24M+ users!", delay: 3300 }
    ],
    'Git.md': [
      { line: 1, content: "# Git - Version Control Master 🌿", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## My Git Workflow", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "```bash", delay: 1400 },
      { line: 6, content: "git checkout -b feature/new-component", delay: 1700 },
      { line: 7, content: "git add -A", delay: 2000 },
      { line: 8, content: "git commit -m 'feat: add responsive navbar'", delay: 2300 },
      { line: 9, content: "git push origin feature/new-component", delay: 2600 },
      { line: 10, content: "```", delay: 2800 },
      { line: 11, content: "", delay: 3000 },
      { line: 12, content: "🎯 **Skills:** Branching, Merging, Rebasing", delay: 3300 }
    ],
    'GitHub.md': [
      { line: 1, content: "# GitHub - Code Collaboration Hub 🐙", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## My GitHub Stats", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "🚀 **Repositories:** 15+ active projects", delay: 1400 },
      { line: 6, content: "⭐ **Contributions:** 500+ commits this year", delay: 1700 },
      { line: 7, content: "🔧 **Skills:**", delay: 2000 },
      { line: 8, content: "- Pull Request reviews", delay: 2300 },
      { line: 9, content: "- Issue tracking & management", delay: 2600 },
      { line: 10, content: "- CI/CD with GitHub Actions", delay: 2900 },
      { line: 11, content: "", delay: 3100 },
      { line: 12, content: "🌟 **Portfolio:** github.com/azahruddin", delay: 3400 }
    ],
    'Render.md': [
      { line: 1, content: "# Render - Cloud Deployment 🌥️", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## Deployment Experience", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "🎯 **Projects Deployed:**", delay: 1400 },
      { line: 6, content: "- Arsved.com wellness platform", delay: 1700 },
      { line: 7, content: "- AI News Portal with fact-checking", delay: 2000 },
      { line: 8, content: "- HRMS dashboard application", delay: 2300 },
      { line: 9, content: "", delay: 2500 },
      { line: 10, content: "⚡ **Benefits:** Auto-deployment from Git", delay: 2700 },
      { line: 11, content: "🚀 **Performance:** 99.9% uptime achieved", delay: 3000 },
      { line: 12, content: "💡 **SSL certificates:** Automatic HTTPS", delay: 3300 }
    ],
    'Netlify.md': [
      { line: 1, content: "# Netlify - Frontend Deployment 🚀", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## Netlify Mastery", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "🎯 **Features Used:**", delay: 1400 },
      { line: 6, content: "- Continuous deployment from GitHub", delay: 1700 },
      { line: 7, content: "- Form handling for contact pages", delay: 2000 },
      { line: 8, content: "- Custom domains & SSL", delay: 2300 },
      { line: 9, content: "- Edge functions for dynamic content", delay: 2600 },
      { line: 10, content: "", delay: 2800 },
      { line: 11, content: "⚡ **Performance:** Global CDN distribution", delay: 3000 },
      { line: 12, content: "🌟 **Result:** Lightning-fast websites", delay: 3300 }
    ],
    'Gemini-API.js': [
      { line: 1, content: "// Gemini API - AI Integration Expert 🤖", delay: 0 },
      { line: 2, content: "import { GoogleGenerativeAI } from '@google/generative-ai'", delay: 500 },
      { line: 3, content: "", delay: 800 },
      { line: 4, content: "// 🎯 AI Integration Skills:", delay: 1000 },
      { line: 5, content: "// ✓ Built AI-powered fact-checking system", delay: 1300 },
      { line: 6, content: "// ✓ Real-time news reliability analysis", delay: 1600 },
      { line: 7, content: "// ✓ Enhanced user experience with AI", delay: 1900 },
      { line: 8, content: "", delay: 2100 },
      { line: 9, content: "const genAI = new GoogleGenerativeAI(API_KEY)", delay: 2300 },
      { line: 10, content: "", delay: 2500 },
      { line: 11, content: "// 🚀 Result: Smarter, more reliable news portal", delay: 2700 }
    ],
    'about.md': [
      { line: 1, content: "# About Azahruddin Mohammad Hassan 👨‍💻", delay: 0 },
      { line: 2, content: "", delay: 500 },
      { line: 3, content: "## Frontend Developer | React.js Specialist", delay: 800 },
      { line: 4, content: "", delay: 1100 },
      { line: 5, content: "🎯 **Specialization:** React.js & Tailwind CSS", delay: 1400 },
      { line: 6, content: "🚀 **Experience:** 5+ Enterprise Applications", delay: 1700 },
      { line: 7, content: "⚡ **Performance:** 22% faster rendering achieved", delay: 2000 },
      { line: 8, content: "👥 **Impact:** Serving 5000+ users", delay: 2300 },
      { line: 9, content: "", delay: 2500 },
      { line: 10, content: "## Education", delay: 2700 },
      { line: 11, content: "🎓 B.Tech IT (2020-2024)", delay: 2900 },
      { line: 12, content: "📍 SRMCEM, Lucknow", delay: 3100 }
    ],
    'experience.json': [
      { line: 1, content: "{", delay: 0 },
      { line: 2, content: '  "currentRole": {', delay: 500 },
      { line: 3, content: '    "position": "Frontend Developer",', delay: 800 },
      { line: 4, content: '    "company": "Venture Consultancy Services",', delay: 1100 },
      { line: 5, content: '    "location": "Lucknow",', delay: 1400 },
      { line: 6, content: '    "duration": "Jan 2025 - Present",', delay: 1700 },
      { line: 7, content: '    "achievements": [', delay: 2000 },
      { line: 8, content: '      "Built apps for 5000+ users",', delay: 2300 },
      { line: 9, content: '      "22% performance improvement",', delay: 2600 },
      { line: 10, content: '      "4 enterprise projects delivered"', delay: 2900 },
      { line: 11, content: '    ]', delay: 3200 },
      { line: 12, content: '  }', delay: 3400 }
    ],
    'projects.json': [
      { line: 1, content: "{", delay: 0 },
      { line: 2, content: '  "featuredProjects": [', delay: 500 },
      { line: 3, content: '    {', delay: 800 },
      { line: 4, content: '      "name": "Arsved.com",', delay: 1100 },
      { line: 5, content: '      "type": "Full-stack Wellness Platform",', delay: 1400 },
      { line: 6, content: '      "tech": ["React", "Node.js", "Express"]', delay: 1700 },
      { line: 7, content: '    },', delay: 2000 },
      { line: 8, content: '    {', delay: 2300 },
      { line: 9, content: '      "name": "AI News Portal",', delay: 2600 },
      { line: 10, content: '      "features": "AI fact-checking + district filter"', delay: 2900 },
      { line: 11, content: '    }', delay: 3200 },
      { line: 12, content: '  ]', delay: 3400 }
    ]
  }

  const openFile = (fileName) => {
    setActiveFile(fileName)
    if (!openTabs.includes(fileName)) {
      setOpenTabs(prev => [...prev, fileName])
    }
    setCurrentLine(0)
  }

  const closeTab = (fileName) => {
    const newTabs = openTabs.filter(tab => tab !== fileName)
    setOpenTabs(newTabs)
    if (fileName === activeFile && newTabs.length > 0) {
      setActiveFile(newTabs[0])
    }
  }

  // Use API data if available, fallback to default content
  const getRawContent = () => {
    const content = (Object.keys(fileContents).length > 0 ? fileContents : defaultFileContents)[activeFile] || 
      (Object.keys(fileContents).length > 0 ? fileContents : defaultFileContents)['React.jsx']
    
    // If content is already an array (from defaultFileContents), return it
    if (Array.isArray(content)) {
      return content
    }
    
    // If content is a string (from static data), convert it to array format
    if (typeof content === 'string') {
      const lines = content.split('\n')
      return lines.map((lineContent, index) => ({
        line: index + 1,
        content: lineContent,
        delay: index * 100
      }))
    }
    
    // Fallback
    return [{ line: 1, content: '// Loading...', delay: 0 }]
  }

  const currentFileContent = getRawContent()

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine(prev => (prev + 1) % currentFileContent.length)
    }, 500)
    return () => clearInterval(interval)
  }, [activeFile, currentFileContent.length])

  return (
    <section id="about" className="pt-4 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="glass-effect relative overflow-hidden bg-gradient-to-br from-gray-900/50 to-black/50 border-white/10 border rounded-3xl pt-8 pr-8 pb-8 pl-8"
        >
          {/* IDE Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
              </div>
              <span className="text-sm text-white/50">Azahruddin's Skills IDE</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-400 flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                Live
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* File Explorer */}
            <aside className="lg:col-span-3 space-y-2">
              <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-4">Skills Explorer</div>
              <div className="space-y-1">
                <FileSystemRenderer 
                  items={fileSystem} 
                  openFolders={openFolders}
                  toggleFolder={toggleFolder}
                  openFile={openFile}
                  activeFile={activeFile}
                  level={0}
                />
              </div>
            </aside>

            {/* Code Editor */}
            <main className="lg:col-span-6">
              <div className="bg-gray-950/80 border border-white/10 rounded-2xl overflow-hidden">
                {/* Editor Tabs */}
                <div className="flex items-center gap-1 p-2 border-b border-white/10 bg-gray-900/50 overflow-x-auto">
                  {openTabs.map((tab) => (
                    <motion.div 
                      key={tab}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className={`flex gap-2 border rounded-lg pt-2 pr-4 pb-2 pl-4 items-center cursor-pointer transition-colors min-w-fit ${
                        tab === activeFile 
                          ? 'bg-blue-500/20 border-blue-500/30' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                      onClick={() => setActiveFile(tab)}
                    >
                      <FileCode className="h-3 w-3 text-blue-400" />
                      <span className={`text-xs whitespace-nowrap ${
                        tab === activeFile ? 'text-blue-300' : 'text-white/70'
                      }`}>
                        {tab}
                      </span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          closeTab(tab)
                        }}
                        className="h-3 w-3 text-white/40 hover:text-white cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </motion.div>
                  ))}
                  <button className="p-2 hover:bg-white/5 rounded-lg">
                    <Plus className="h-4 w-4 text-white/40" />
                  </button>
                </div>
                
                {/* Code Content */}
                <div className="leading-7 min-h-96 relative text-sm font-mono pt-4 pr-4 pb-4 pl-4">
                  <div className="absolute inset-4 space-y-1">
                    {currentFileContent.map((codeLine, index) => (
                      <CodeLine 
                        key={`${activeFile}-${codeLine.line}`}
                        line={codeLine.line}
                        content={codeLine.content}
                        delay={codeLine.delay}
                        isVisible={currentLine >= index}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Project Info */}
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold sf-pro-display">Azahruddin's Tech Stack</h3>
                  <p className="text-sm text-white/50">Fullstack Developer</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-xs bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-2">
                    <Star className="h-3 w-3" />
                    Skills
                  </button>
                  <button className="px-3 py-1.5 text-xs bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-2">
                    <GitBranch className="h-3 w-3" />
                    Portfolio
                  </button>
                </div>
              </div>
            </main>

            {/* Terminal & Output */}
            <aside className="lg:col-span-3 space-y-4">
              {/* Live Terminal */}
              <div className="bg-gray-950/80 border border-white/10 rounded-xl">
                <div className="flex items-center justify-between p-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-cyan-400" />
                    <span className="text-sm font-medium">Terminal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full animate-pulse bg-cyan-400"></div>
                    <span className="text-xs text-cyan-400">Live</span>
                  </div>
                </div>
                <TerminalOutput />
              </div>

              {/* Live Preview */}
              <div className="bg-gray-950/80 border border-white/10 rounded-xl">
                <div className="flex items-center justify-between p-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-blue-400" />
                    <span className="text-sm font-medium">Skills Stats</span>
                  </div>
                  <button className="p-1 hover:bg-white/10 rounded">
                    <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
                <LivePreview />
              </div>
            </aside>
          </div>

          {/* Floating action buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button className="hover:bg-white/20 transition-all bg-white/10 rounded-full pt-3 pr-3 pb-3 pl-3">
              <Play className="w-5 h-5 text-neutral-50" />
            </button>
            <button className="hover:bg-white/20 transition-all bg-white/10 rounded-full pt-3 pr-3 pb-3 pl-3">
              <Share className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const FileExplorerItem = ({ icon: Icon, name, color, indent = 0, active = false }) => {
  const paddingLeft = `${(indent + 1) * 1.5}rem`
  
  return (
    <div 
      className={`flex items-center gap-2 p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors ${
        active ? 'bg-blue-500/10 border border-blue-500/20' : ''
      }`}
      style={{ paddingLeft }}
    >
      <Icon className={`h-4 w-4 ${color}`} />
      <span className={`text-sm ${active ? 'text-blue-300' : ''}`}>{name}</span>
    </div>
  )
}

const CodeLine = ({ line, content, delay, isVisible }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -10 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
      className="flex"
    >
      <span className="text-white/30 w-8 text-right mr-4">{line}</span>
      <SyntaxHighlightedCode content={content} />
    </motion.div>
  )
}

const FileSystemRenderer = ({ items, openFolders, toggleFolder, openFile, activeFile, level = 0 }) => {
  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop()
    switch (extension) {
      case 'tsx':
      case 'jsx':
        return <FileCode className="h-4 w-4 text-blue-400" />
      case 'js':
        return <FileCode className="h-4 w-4 text-yellow-400" />
      case 'css':
        return <FileCode className="h-4 w-4 text-green-400" />
      case 'html':
        return <FileCode className="h-4 w-4 text-orange-400" />
      case 'sql':
        return <Database className="h-4 w-4 text-blue-500" />
      case 'json':
        return <FileCode className="h-4 w-4 text-yellow-400" />
      case 'md':
        return <FileText className="h-4 w-4 text-gray-400" />
      default:
        return <FileCode className="h-4 w-4 text-white/60" />
    }
  }

  return items.map((item, index) => (
    <motion.div
      key={item.name}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{ marginLeft: `${level * 16}px` }}
    >
      {item.type === 'folder' ? (
        <div>
          <button
            onClick={() => toggleFolder(item.name)}
            className="flex items-center gap-2 py-1 px-2 hover:bg-white/5 rounded-md transition-colors w-full text-left"
          >
            {openFolders.includes(item.name) ? (
              <ChevronDown className="h-3 w-3 text-white/50" />
            ) : (
              <ChevronRight className="h-3 w-3 text-white/50" />
            )}
            <Folder className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-white/80">{item.name}</span>
          </button>
          {openFolders.includes(item.name) && item.children && (
            <FileSystemRenderer 
              items={item.children} 
              openFolders={openFolders}
              toggleFolder={toggleFolder}
              openFile={openFile}
              activeFile={activeFile}
              level={level + 1} 
            />
          )}
        </div>
      ) : (
        <button
          onClick={() => openFile(item.name)}
          className="flex items-center gap-2 py-1 px-2 hover:bg-white/5 rounded-md transition-colors w-full text-left"
        >
          <div className="w-3" />
          {getFileIcon(item.name)}
          <span className={`text-sm ${
            activeFile === item.name ? 'text-blue-300' : 'text-white/70'
          }`}>
            {item.name}
          </span>
        </button>
      )}
    </motion.div>
  ))
}

const SyntaxHighlightedCode = ({ content }) => {
  // Simple syntax highlighting
  let highlightedContent = content
    .replace(/\b(import|export|const|interface|useState|useEffect|React|from)\b/g, '<span class="text-purple-400">$1</span>')
    .replace(/\b(string|boolean|null|true|false)\b/g, '<span class="text-orange-300">$1</span>')
    .replace(/(['"`])([^'"`]*)\1/g, '<span class="text-cyan-400">$1$2$1</span>')
    .replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '<span class="text-blue-300">$1</span>:')
    .replace(/\{|\}|\[|\]|\(|\)/g, '<span class="text-white/60">$&</span>')

  return <span dangerouslySetInnerHTML={{ __html: highlightedContent }} />
}

const TerminalOutput = () => {
  const terminalLines = [
    { text: "→ azahruddin skills --showcase", color: "text-cyan-400" },
    { text: "🚀 Loading developer skills...", color: "text-white/60" },
    { text: "✓ React.js expertise loaded", color: "text-blue-400" },
    { text: "✓ JavaScript fundamentals ready", color: "text-blue-400" },
    { text: "✓ Tailwind CSS styles compiled", color: "text-cyan-400" },
    { text: "✓ Node.js backend connected", color: "text-purple-400" },
    { text: "⚡ Skills showcase running on port 3000", color: "text-yellow-400" },
    { text: "Portfolio.jsx compiled in 542ms", color: "text-white/40" },
    { text: "→ azahruddin test --all", color: "text-cyan-400" },
    { text: "✅ All 15+ projects tested", color: "text-cyan-400" },
    { text: "Code quality: 98.5%", color: "text-white/40" },
    { text: "→ Ready for collaboration!", color: "text-blue-400" },
  ]

  return (
    <div className="p-3 font-mono text-xs space-y-2 h-48 overflow-y-auto">
      {terminalLines.map((line, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={line.color}
        >
          {line.text}
        </motion.div>
      ))}
    </div>
  )
}

const LivePreview = () => {
  return (
    <div className="p-3 space-y-3">
      <div className="bg-blue-500/20 rounded-lg pt-3 pr-3 pb-3 pl-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium">Skills Mastery</span>
          <span className="text-xs text-cyan-400">95/100</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '95%' }}
            transition={{ duration: 2, delay: 1 }}
            className="h-1 rounded-full bg-cyan-400"
          />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/60">Active Projects</span>
          <span className="text-cyan-400">15+ ↑5</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/60">Code Quality</span>
          <span className="text-blue-400">98.5%</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/60">Performance</span>
          <span className="text-purple-400">A+</span>
        </div>
      </div>
    </div>
  )
}

export default IDESection