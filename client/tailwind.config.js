/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Royal blue action colour. Kept under `brand` so existing
        // semantic classes (btn-primary, text-brand-600…) stay stable.
        brand: {
          50: '#eff5ff',
          100: '#dbe8fe',
          200: '#bfd7fe',
          300: '#93bbfd',
          400: '#6096fa',
          500: '#3b76f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // Deep navy — the ParcelPro foundation colour.
        navy: {
          50: '#f4f7fb',
          100: '#e7eef6',
          200: '#cbd9e9',
          300: '#a2b9d3',
          400: '#7294b7',
          500: '#4f749b',
          600: '#3e5e80',
          700: '#344d68',
          800: '#2c4157',
          900: '#142b4a',
          950: '#0b1a2e',
        },
        // Warm orange accent for CTAs, COD and highlights.
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        ink: '#0f172a',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 8px 24px -12px rgb(15 23 42 / 0.10)',
        'card-hover':
          '0 18px 40px -20px rgb(20 43 74 / 0.28), 0 8px 16px -12px rgb(20 43 74 / 0.16)',
        soft: '0 1px 2px 0 rgb(15 23 42 / 0.05), 0 4px 12px -6px rgb(15 23 42 / 0.08)',
        glow: '0 10px 30px -12px rgb(37 99 235 / 0.55)',
        'accent-glow': '0 10px 30px -12px rgb(249 115 22 / 0.55)',
        sidebar: '0 24px 60px -30px rgb(11 26 46 / 0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgb(255 255 255 / 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.055) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgb(15 23 42 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / 0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '42px 42px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
