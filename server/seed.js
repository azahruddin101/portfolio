const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const Skill = require('./models/Skill');
const Project = require('./models/Project');

dotenv.config();

// Function to convert image to base64
function imageToBase64(imagePath) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const ext = path.extname(imagePath).toLowerCase();
    
    let mimeType;
    switch(ext) {
      case '.png':
        mimeType = 'image/png';
        break;
      case '.jpg':
      case '.jpeg':
        mimeType = 'image/jpeg';
        break;
      case '.gif':
        mimeType = 'image/gif';
        break;
      case '.webp':
        mimeType = 'image/webp';
        break;
      default:
        mimeType = 'image/png';
    }
    
    return `data:${mimeType};base64,${base64Image}`;
  } catch (error) {
    console.error(`Error converting ${imagePath}:`, error.message);
    return '';
  }
}

// Convert project images from assets folder
const projectsDir = path.join(__dirname, '../src/assets/projects');
const arsvedImage = imageToBase64(path.join(projectsDir, 'arsved.png'));
const cnewsImage = imageToBase64(path.join(projectsDir, 'cnews.png'));
const cvbuilderImage = imageToBase64(path.join(projectsDir, 'cvbuilder.png'));

// Sample skills data - ALL SKILLS FROM YOUR STATIC DATA
const sampleSkills = [
  {
    fileName: 'React.jsx',
    category: 'frontend',
    displayName: 'React.js',
    fileExtension: '.jsx',
    icon: 'FileCode',
    color: 'text-blue-400',
    order: 1,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'JavaScript.js',
    category: 'frontend',
    displayName: 'JavaScript',
    fileExtension: '.js',
    icon: 'FileCode',
    color: 'text-yellow-400',
    order: 2,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'TailwindCSS.css',
    category: 'frontend',
    displayName: 'Tailwind CSS',
    fileExtension: '.css',
    icon: 'FileCode',
    color: 'text-cyan-400',
    order: 3,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'HTML5.html',
    category: 'frontend',
    displayName: 'HTML5',
    fileExtension: '.html',
    icon: 'FileCode',
    color: 'text-orange-400',
    order: 4,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'CSS3.css',
    category: 'frontend',
    displayName: 'CSS3',
    fileExtension: '.css',
    icon: 'FileCode',
    color: 'text-blue-300',
    order: 5,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'MaterialUI.jsx',
    category: 'frontend',
    displayName: 'Material-UI',
    fileExtension: '.jsx',
    icon: 'FileCode',
    color: 'text-blue-500',
    order: 6,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'FramerMotion.jsx',
    category: 'frontend',
    displayName: 'Framer Motion',
    fileExtension: '.jsx',
    icon: 'FileCode',
    color: 'text-pink-400',
    order: 7,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Node.js',
    category: 'backend',
    displayName: 'Node.js',
    fileExtension: '.js',
    icon: 'Server',
    color: 'text-green-500',
    order: 8,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Express.js',
    category: 'backend',
    displayName: 'Express.js',
    fileExtension: '.js',
    icon: 'Server',
    color: 'text-gray-400',
    order: 9,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'MySQL.sql',
    category: 'backend',
    displayName: 'MySQL',
    fileExtension: '.sql',
    icon: 'Database',
    color: 'text-blue-600',
    order: 10,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'REST-APIs.js',
    category: 'backend',
    displayName: 'REST APIs',
    fileExtension: '.js',
    icon: 'Server',
    color: 'text-purple-400',
    order: 11,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'VSCode.md',
    category: 'tools',
    displayName: 'VS Code',
    fileExtension: '.md',
    icon: 'Settings',
    color: 'text-blue-400',
    order: 12,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Git.md',
    category: 'tools',
    displayName: 'Git',
    fileExtension: '.md',
    icon: 'GitBranch',
    color: 'text-orange-500',
    order: 13,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'GitHub.md',
    category: 'tools',
    displayName: 'GitHub',
    fileExtension: '.md',
    icon: 'Github',
    color: 'text-white',
    order: 14,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Render.md',
    category: 'tools',
    displayName: 'Render',
    fileExtension: '.md',
    icon: 'Cloud',
    color: 'text-purple-400',
    order: 15,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Netlify.md',
    category: 'tools',
    displayName: 'Netlify',
    fileExtension: '.md',
    icon: 'Cloud',
    color: 'text-teal-400',
    order: 16,
    isActive: true,
    content: [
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
    ]
  },
  {
    fileName: 'Gemini-API.js',
    category: 'tools',
    displayName: 'Gemini API',
    fileExtension: '.js',
    icon: 'Sparkles',
    color: 'text-blue-400',
    order: 17,
    isActive: true,
    content: [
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
    ]
  }
];

// Sample projects data - YOUR PROJECT PORTFOLIO
const sampleProjects = [
  {
    title: 'Arsved.com - Wellness Platform',
    description: 'A comprehensive wellness platform designed to promote healthy living through personalized health tips, diet plans, and wellness resources. Built with modern web technologies for optimal user experience.',
    type: 'Full Stack Web Application',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    features: [
      'Personalized health recommendations',
      'Interactive diet planning tools',
      'Wellness resource library',
      'User authentication system',
      'Responsive design for all devices'
    ],
    achievements: [
      'Improved user engagement by 35%',
      'Successfully serving 5000+ active users',
      'Achieved 22% faster page load times',
      'Implemented secure authentication with JWT'
    ],
    image: arsvedImage, // Base64 image from assets
    liveUrl: 'https://arsved.com',
    githubUrl: 'https://github.com/azahruddin/arsved',
    order: 1,
    isFeatured: true,
    isActive: true
  },
  {
    title: 'AI News Portal with Fact-Checking',
    description: 'An intelligent news aggregation platform that uses Google Gemini API to analyze news articles and provide real-time fact-checking. Helps users distinguish reliable news from misinformation.',
    type: 'Full Stack Web Application',
    technologies: ['React.js', 'Gemini API', 'Node.js', 'Express.js', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Real-time news aggregation',
      'AI-powered fact-checking using Gemini API',
      'Reliability score for each news article',
      'Source credibility analysis',
      'Smooth animations and modern UI',
      'Responsive design'
    ],
    achievements: [
      'Integrated Google Gemini API for intelligent analysis',
      'Built comprehensive fact-checking algorithm',
      'Enhanced user trust in news consumption',
      'Smooth UI with Framer Motion animations'
    ],
    image: cnewsImage, // Base64 image from assets
    liveUrl: 'https://ai-news-portal.netlify.app',
    githubUrl: 'https://github.com/azahruddin/ai-news-portal',
    order: 2,
    isFeatured: true,
    isActive: true
  },
  {
    title: 'Pharmacy Management System',
    description: 'A robust pharmacy management system designed to streamline inventory management, prescription tracking, and sales operations. Built with focus on reliability and ease of use.',
    type: 'Full Stack Web Application',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Material-UI'],
    features: [
      'Inventory management system',
      'Prescription tracking',
      'Sales and billing module',
      'Supplier management',
      'Automated stock alerts',
      'Comprehensive reporting dashboard'
    ],
    achievements: [
      'Optimized database queries for 15% faster performance',
      'Reduced inventory discrepancies by 40%',
      'Streamlined pharmacy operations',
      'Handled data for 5000+ transactions'
    ],
    image: cvbuilderImage, // Base64 image from assets
    liveUrl: 'https://pharmacy-system.render.com',
    githubUrl: 'https://github.com/azahruddin/pharmacy-management',
    order: 3,
    isFeatured: true,
    isActive: true
  }
];

const seedDatabase = async () => {
  try {
    console.log('🖼️  Converting project images to base64...');
    
    // Check if images were converted successfully
    const imageStats = [
      { name: 'Arsved', size: arsvedImage.length },
      { name: 'AI News Portal', size: cnewsImage.length },
      { name: 'Pharmacy System', size: cvbuilderImage.length }
    ];
    
    imageStats.forEach(({ name, size }) => {
      const sizeKB = (size / 1024).toFixed(2);
      const sizeMB = (size / (1024 * 1024)).toFixed(2);
      console.log(`   ✓ ${name}: ${sizeKB} KB (${sizeMB} MB)`);
    });
    
    console.log('');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Skill.deleteMany({});
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert sample skills
    await Skill.insertMany(sampleSkills);
    console.log(`✅ Added ${sampleSkills.length} sample skills`);

    // Insert sample projects
    await Project.insertMany(sampleProjects);
    console.log(`✅ Added ${sampleProjects.length} sample projects (with base64 images)`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Start the server: npm run dev');
    console.log('2. Visit http://localhost:5173');
    console.log('3. Create your admin account');
    console.log('4. Your projects will already have images! 🖼️');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
