# Portfolio Website - Azahruddin

[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, high-performance portfolio website showcasing full-stack development projects and skills. Built with React 19, featuring smooth animations, interactive components, and a sleek dark design optimized for performance and user experience.

## ✨ Features

- **🚀 Blazing Fast**: Built with Vite for instant hot module replacement and optimized production builds
- **🎨 Modern Design**: Sleek dark theme with gradient effects and glass morphism
- **✨ Smooth Animations**: Powered by Framer Motion with intersection observers
- **📱 Fully Responsive**: Mobile-first design approach with Tailwind CSS
- **🔐 Admin Dashboard**: Secure authentication for content management
- **⚡ Performance Optimized**: Lazy loading, code splitting, and optimized assets
- **♿ Accessible**: WCAG compliant with semantic HTML and ARIA labels

## 🛠️ Tech Stack

### Frontend
- **React 19**: Latest features with modern hooks and concurrent rendering
- **Vite**: Next-generation frontend tooling with lightning-fast HMR
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Framer Motion**: Production-ready animation library
- **Lucide React**: Beautiful, consistent icon library

### Backend
- **Node.js & Express**: RESTful API server
- **MongoDB & Mongoose**: NoSQL database with ODM
- **JWT Authentication**: Secure token-based authentication
- **Bcrypt**: Password hashing and security

### DevOps & Tools
- **Git**: Version control
- **ESLint**: Code quality and consistency
- **PostCSS**: CSS processing and optimization

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (for backend functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/azahruddin101/portfolio.git
   cd portfolio
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Configure environment variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```

5. **Start the development servers**
   
   Terminal 1 - Frontend:
   ```bash
   npm run dev
   ```
   
   Terminal 2 - Backend:
   ```bash
   cd server
   npm start
   ```

6. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## 📦 Build for Production

```bash
# Build frontend
npm run build

# Preview production build
npm run preview

# Build backend (if needed)
cd server
npm run build
```

The optimized production files will be generated in the `dist` folder.

## 📁 Project Structure

```
portfolio/
├── public/                  # Static assets
│   ├── me.jpeg             # Profile image
│   ├── Azahruddin.pdf      # Resume
│   └── _redirects          # Netlify redirects
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx      # Navigation header with glass effect
│   │   ├── Hero.jsx        # Hero section with profile
│   │   ├── IDESection.jsx  # Interactive IDE showcase
│   │   ├── SuccessStories.jsx  # Testimonials & stats
│   │   ├── Features.jsx    # Feature highlights
│   │   ├── CTA.jsx         # Call-to-action section
│   │   ├── Footer.jsx      # Footer with social links
│   │   ├── GlowButton.jsx  # Custom animated button
│   │   ├── Dashboard.jsx   # Admin dashboard
│   │   ├── Login.jsx       # Authentication
│   │   ├── ProjectForm.jsx # Project management
│   │   └── SkillForm.jsx   # Skills management
│   ├── contexts/
│   │   └── AuthContext.jsx # Authentication context
│   ├── utils/
│   │   └── scroll.js       # Smooth scroll utilities
│   ├── assets/             # Images and media
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── server/                 # Backend API
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Skill.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── middleware/
│   │   └── auth.js         # JWT authentication
│   ├── seed.js             # Database seeding
│   └── server.js           # Express server
└── package.json
```

## 🎯 Key Features

### Interactive Hero Section
- Dynamic profile image with smooth animations
- Gradient text effects with glass morphism
- Mouse-tracking glow button with custom effects
- Responsive layout adapting to all screen sizes

### Admin Dashboard
- Secure JWT-based authentication
- Project management (Create, Read, Update, Delete)
- Skills management with category organization
- Protected routes with context-based state management

### Animated IDE Section
- Real-time code typing simulation
- Interactive file explorer with syntax highlighting
- Live terminal output with color coding
- Performance metrics dashboard

### Success Stories & Testimonials
- Animated counter statistics with intersection observer
- Client testimonials with hover effects
- Staggered animation timing for visual appeal

### Features Showcase
- Six key feature highlights with icons
- Smooth entrance animations on scroll
- Hover effects with transform and glow

## 🎨 Customization

### Theme Colors
The design uses a carefully crafted color palette:

```css
/* Primary Colors */
--primary-blue: #3B82F6 to #2563EB
--accent-cyan: #06B6D4 to #0891B2
--background: #000000
--text-primary: #FFFFFF
--text-secondary: rgba(255, 255, 255, 0.6)

/* Gradients */
--gradient-primary: linear-gradient(to right, #3B82F6, #2563EB)
--gradient-accent: linear-gradient(to right, #06B6D4, #0891B2)
--gradient-mixed: linear-gradient(to right, #3B82F6, #06B6D4)
```

### Typography
Multiple premium fonts included via Google Fonts:
- **Primary**: SF Pro Display/Text
- **Alternatives**: Geist, Inter, Roboto, Montserrat, Poppins
- **Code**: JetBrains Mono, Fira Code

### Animation Timing
Customize animation delays in `tailwind.config.js`:
```js
animation: {
  'fade-in': 'fadeIn 0.6s ease-out',
  'slide-up': 'slideUp 0.8s ease-out',
  'glow': 'glow 2s ease-in-out infinite',
}
```

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register    # Register new admin user
POST   /api/auth/login       # Login and get JWT token
GET    /api/auth/me          # Get current user (protected)
```

### Projects
```
GET    /api/projects         # Get all projects
GET    /api/projects/:id     # Get single project
POST   /api/projects         # Create project (protected)
PUT    /api/projects/:id     # Update project (protected)
DELETE /api/projects/:id     # Delete project (protected)
```

### Skills
```
GET    /api/skills           # Get all skills
POST   /api/skills           # Create skill (protected)
PUT    /api/skills/:id       # Update skill (protected)
DELETE /api/skills/:id       # Delete skill (protected)
```

## ⚡ Performance Optimizations

- **Code Splitting**: Dynamic imports for route-based splitting
- **Lazy Loading**: Images and components loaded on demand
- **Optimized Animations**: Using `transform` and `opacity` for GPU acceleration
- **Intersection Observer**: Animations triggered only when visible
- **Tree Shaking**: Unused code automatically removed in production
- **Asset Optimization**: Images compressed and served in modern formats
- **Caching Strategy**: Proper cache headers for static assets

## 🌐 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | 88+     |
| Firefox | 85+     |
| Safari  | 14+     |
| Edge    | 88+     |
| Opera   | 74+     |

## 📱 Responsive Breakpoints

```
sm:  640px   # Small devices (landscape phones)
md:  768px   # Medium devices (tablets)
lg:  1024px  # Large devices (desktops)
xl:  1280px  # Extra large devices
2xl: 1536px  # 2X large devices
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

Please ensure your code follows the existing style and includes appropriate tests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Azahruddin**
- Portfolio: [Your Portfolio URL]
- GitHub: [@azahruddin101](https://github.com/azahruddin101)
- LinkedIn: [Your LinkedIn]

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons provided by [Lucide React](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- UI components styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

<div align="center">
  <strong>⭐ Star this repository if you found it helpful!</strong>
  <br>
  Made with ❤️ by Azahruddin
</div>
