/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand: deep teal — the ParcelPro identity colour.
        brand: {
          50: '#eef7f8',
          100: '#d5ecef',
          200: '#aed9df',
          300: '#7cc0cb',
          400: '#4aa3b3',
          500: '#0e7490',
          600: '#0b5f77',
          700: '#084a5e',
          800: '#063a4a',
          900: '#042c39',
        },
        // Warm amber accent for CTAs, COD and highlights.
        accent: {
          50: '#fff8eb',
          100: '#feefc7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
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
        card: '0 1px 3px 0 rgb(4 44 57 / 0.08), 0 1px 2px -1px rgb(4 44 57 / 0.06)',
        'card-hover':
          '0 10px 25px -8px rgb(4 44 57 / 0.18), 0 4px 8px -4px rgb(4 44 57 / 0.08)',
      },
    },
  },
  plugins: [],
};
