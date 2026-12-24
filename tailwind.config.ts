import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Global theme colors from logos
        orange: {
          light: '#FFB74D',
          DEFAULT: '#FB8C00',
          dark: '#E65100',
        },
        blue: {
          light: '#64B5F6',
          DEFAULT: '#2196F3',
          dark: '#0D47A1',
        },
        navy: {
          DEFAULT: '#0A192F',
          dark: '#050B16',
        },
        // Season 1: Warm orange court, dusky teal arena, white headlines
        season1: {
          court: '#D8965A',
          arena: '#5F7A7A',
          headline: '#FFFFFF',
        },
        // Season 2: Dark teal, spotlight beams, magenta accent, distressed headlines
        season2: {
          teal: '#0F4C5C',
          spotlight: '#1A3A4A',
          magenta: '#D81B60',
          headline: '#E0E0E0',
        },
        // Season 3: Orange, light blue, navy theme
        season3: {
          orange: '#FB8C00',
          lightBlue: '#64B5F6',
          navy: '#0A192F',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
      },
      animation: {
        'heart-burst': 'heartBurst 0.6s ease-out forwards',
        'button-press': 'buttonPress 0.2s ease-out forwards',
        'button-tilt': 'buttonTilt 0.3s ease-out forwards',
      },
      keyframes: {
        heartBurst: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1.5) rotate(360deg)', opacity: '0' },
        },
        buttonPress: {
          '0%': { transform: 'scale(1) translateZ(0)' },
          '100%': { transform: 'scale(0.95) translateZ(-20px)' },
        },
        buttonTilt: {
          '0%': { transform: 'rotateX(0) rotateY(0)' },
          '100%': { transform: 'rotateX(10deg) rotateY(10deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;