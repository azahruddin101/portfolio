# Nexus Studio - React Version

A modern, premium development platform landing page built with React, featuring stunning animations and a sleek dark design.

## Features

- **Modern React Architecture**: Built with React 19 and modern hooks
- **Smooth Animations**: Powered by Framer Motion for buttery-smooth transitions
- **Responsive Design**: Tailwind CSS with mobile-first approach
- **Interactive Elements**: Custom glow buttons, hover effects, and animated counters
- **Performance Optimized**: Fast loading times and smooth scrolling
- **TypeScript Ready**: Easy to migrate to TypeScript if needed

## Tech Stack

- **React 19**: Latest version with modern hooks and features
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Production-ready motion library for React
- **Lucide React**: Beautiful, customizable icons
- **PostCSS**: CSS preprocessing with autoprefixer

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the provided localhost URL (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` folder.

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.jsx       # Navigation header
│   ├── Hero.jsx         # Hero section with call-to-action
│   ├── IDESection.jsx   # Interactive IDE demonstration
│   ├── SuccessStories.jsx # Customer testimonials
│   ├── Features.jsx     # Feature showcase
│   ├── CTA.jsx          # Call-to-action section
│   ├── Footer.jsx       # Footer with links
│   └── GlowButton.jsx   # Custom animated button
├── App.jsx              # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles and Tailwind imports
```

## Key Components

### Header
- Fixed navigation with glass morphism effect
- Mobile-responsive hamburger menu
- Smooth scroll animations

### Hero Section
- Eye-catching gradient text
- Animated call-to-action buttons
- Custom glow button with mouse tracking

### IDE Section
- Animated code typing simulation
- File explorer with hover effects
- Live terminal output simulation
- Performance metrics dashboard

### Success Stories
- Animated counter statistics
- Hover effects on testimonial cards
- Intersection observer animations

### Features Grid
- Six key feature highlights
- Animated icons and descriptions
- Staggered animation timing

## Animations

The website features several types of animations:

1. **Page Load Animations**: Fade-in and slide-up effects on scroll
2. **Hover Effects**: Interactive cards with transform and glow effects
3. **Typing Animation**: Simulated code typing in the IDE section
4. **Counter Animation**: Animated statistics with easing functions
5. **Button Effects**: Glow button with mouse position tracking

## Customization

### Colors
The color scheme uses Tailwind's color palette with custom CSS variables. Main colors:
- Primary: Blue gradient (`from-blue-400 to-blue-600`)
- Accent: Cyan (`cyan-400`, `cyan-500`)
- Background: Black with white/10 overlays
- Text: White with various opacity levels

### Fonts
Multiple Google Fonts are included:
- SF Pro Display/Text (primary)
- Geist, Roboto, Montserrat, Poppins
- Various serif and monospace options

### Animation Timing
Animation delays are staggered using Tailwind classes:
- `stagger-1`: 0.2s delay
- `stagger-2`: 0.4s delay
- `stagger-3`: 0.6s delay
- etc.

## Performance Optimizations

- Lazy loading of images
- Optimized animations with `transform` and `opacity`
- Intersection Observer for scroll-triggered animations
- Efficient re-renders with React hooks
- Minimal bundle size with tree-shaking

## Browser Support

- Modern browsers supporting ES2020+
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this for your own projects!

## Credits

- Design inspiration from premium development platforms
- Icons by Lucide React
- Animations powered by Framer Motion
- Built with love using React and Tailwind CSS+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
