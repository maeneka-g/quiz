/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        meme: ['Impact', 'Arial Black', 'sans-serif'],
      },
      colors: {
        brand: {
          purple: '#a855f7',
          blue: '#3b82f6',
          green: '#22c55e',
          yellow: '#f59e0b',
          red: '#ef4444',
        },
      },
      backgroundColor: {
        base: '#0a0a0a',
        card: '#111111',
        elevated: '#1a1a1a',
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'card-in': 'cardIn 0.5s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        cardIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(12px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(168,85,247,0.4)' },
          '50%': { boxShadow: '0 0 24px rgba(168,85,247,0.8)' },
        },
      },
    },
  },
  plugins: [],
}
