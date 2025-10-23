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
- **⚡ Performance Optimized**: Lazy loading, code splitting, and optimized assets
- **♿ Accessible**: WCAG compliant with semantic HTML and ARIA labels
- **🎯 Interactive Components**: Custom glow buttons, animated IDE section, and smooth scrolling

## 🛠️ Tech Stack

- **React 19**: Latest features with modern hooks and concurrent rendering
- **Vite**: Next-generation frontend tooling with lightning-fast HMR
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Framer Motion**: Production-ready animation library for smooth transitions
- **Lucide React**: Beautiful, consistent icon library
- **PostCSS**: CSS processing and optimization
- **ESLint**: Code quality and consistency

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/azahruddin101/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open your browser and navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The optimized production files will be generated in the `dist` folder, ready for deployment.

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
│   │   └── GlowButton.jsx  # Custom animated button
│   ├── utils/
│   │   └── scroll.js       # Smooth scroll utilities
│   ├── assets/             # Images and media
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── eslint.config.js        # ESLint configuration
```

## 🎯 Key Features

### Interactive Hero Section
- Dynamic profile image with smooth animations
- Gradient text effects with glass morphism
- Mouse-tracking glow button with custom effects
- Responsive layout adapting to all screen sizes
- Downloadable resume functionality

### Animated IDE Section
- Real-time code typing simulation
- Interactive file explorer with syntax highlighting
- Live terminal output with color coding
- Performance metrics dashboard
- Fully responsive design

### Success Stories & Testimonials
- Animated counter statistics with intersection observer
- Client testimonials with hover effects
- Staggered animation timing for visual appeal
- Real project highlights

### Features Showcase
- Six key feature highlights with icons
- Smooth entrance animations on scroll
- Hover effects with transform and glow
- Modern card-based design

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

## � Deployment

This project is optimized for deployment on modern hosting platforms:

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add `_redirects` file (already included in `public` folder)

### Vercel
1. Import your GitHub repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages
```bash
npm run build
# Deploy the dist folder to gh-pages branch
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

For support, open an issue in the repository or reach out via social media.

## 🔗 Live Demo

[View Live Portfolio](https://your-portfolio-url.netlify.app) <!-- Update with your actual URL -->

---

<div align="center">
  <strong>⭐ Star this repository if you found it helpful!</strong>
  <br>
  Made with ❤️ by Azahruddin
</div>
