/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sf-pro-display': ['"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        'sf-pro-text': ['"SF Pro Text"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        'geist': ['Geist', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'playfair': ['"Playfair Display"', 'serif'],
        'instrument-serif': ['"Instrument Serif"', 'serif'],
        'merriweather': ['Merriweather', 'serif'],
        'bricolage': ['"Bricolage Grotesque"', 'sans-serif'],
        'jakarta': ['"Plus Jakarta Sans"', 'sans-serif'],
        'manrope': ['Manrope', 'sans-serif'],
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
        'work-sans': ['"Work Sans"', 'sans-serif'],
        'pt-serif': ['"PT Serif"', 'serif'],
        'geist-mono': ['"Geist Mono"', 'monospace'],
        'space-mono': ['"Space Mono"', 'monospace'],
        'quicksand': ['Quicksand', 'sans-serif'],
        'nunito': ['Nunito', 'sans-serif'],
      },
      animation: {
        'fadeIn': 'fadeIn 1.2s ease-out forwards',
        'slideUp': 'slideUp 1s ease-out forwards',
        'blurIn': 'blurIn 1.5s ease-out forwards',
        'typing-1': 'fadeInLine 0.5s ease-out 0s forwards',
        'typing-2': 'fadeInLine 0.5s ease-out 1s forwards',
        'typing-3': 'fadeInLine 0.3s ease-out 1.8s forwards',
        'typing-4': 'fadeInLine 0.5s ease-out 2s forwards',
        'typing-5': 'fadeInLine 0.5s ease-out 2.5s forwards',
        'typing-6': 'fadeInLine 0.5s ease-out 3s forwards',
        'typing-7': 'fadeInLine 0.5s ease-out 3.5s forwards',
        'typing-8': 'fadeInLine 0.3s ease-out 3.8s forwards',
        'typing-9': 'fadeInLine 0.5s ease-out 4s forwards',
        'typing-10': 'fadeInLine 0.5s ease-out 5s forwards',
        'typing-11': 'fadeInLine 0.5s ease-out 5.5s forwards',
        'typing-12': 'fadeInLine 0.3s ease-out 5.8s forwards',
        'typing-13': 'fadeInLine 0.5s ease-out 6s forwards',
        'typing-14': 'fadeInLine 0.5s ease-out 6.5s forwards',
        'typing-15': 'fadeInLine 0.5s ease-out 7s forwards',
        'typing-16': 'fadeInLine 0.5s ease-out 7.5s forwards',
        'countUp': 'countUp 0.8s ease-out forwards',
        'blink': 'blink 1s infinite',
      },
      keyframes: {
        fadeIn: {
          'to': { opacity: '1' }
        },
        slideUp: {
          'to': { transform: 'translateY(0)', opacity: '1' }
        },
        blurIn: {
          'to': { filter: 'blur(0)', opacity: '1' }
        },
        fadeInLine: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        countUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' }
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' }
        }
      },
      backdropBlur: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
}