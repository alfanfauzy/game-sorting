/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light theme colors
        'light': {
          'bg': '#faf8f5',
          'wood': '#d4a574',
          'wood-dark': '#b8936a',
          'sky': '#87ceeb',
          'sand': '#f4e4c1',
          'green': '#5a8f7b',
          'green-dark': '#3d6b5b',
          'orange': '#ff8c42',
          'orange-dark': '#ff6b35',
          'text': '#2d1a0f',
          'text-light': '#5a4a3a',
        },
        // Legacy retro colors (keeping for compatibility)
        'retro': {
          'bg': '#1a1a2e',
          'primary': '#ffd700',
          'secondary': '#ff6b6b',
          'success': '#4ecdc4',
          'error': '#ff4757',
          'accent': '#a855f7',
          'wood': '#8b5a2b',
          'wood-dark': '#5c3a1e',
          'gold': '#f59e0b',
        },
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'retro': ['VT323', 'monospace'],
      },
      fontSize: {
        'retro-xs': '0.5rem',
        'retro-sm': '0.625rem',
        'retro-base': '0.75rem',
        'retro-lg': '1rem',
        'retro-xl': '1.25rem',
        'retro-2xl': '1.5rem',
      },
      animation: {
        'retro-float': 'retro-float 2s ease-in-out infinite',
        'retro-blink': 'retro-blink 1s step-end infinite',
        'pixel-pop': 'pixel-pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'shake': 'shake 0.5s ease-in-out',
        'pop': 'pop 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
      keyframes: {
        'retro-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'retro-blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'pixel-pop': {
          '0%': { transform: 'scale(0)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
        'pop': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
