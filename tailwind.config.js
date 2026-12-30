/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1221',
          light: '#131E35',
          deep: '#070C17',
        },
        gold: {
          DEFAULT: '#C8A055',
          light: '#DFC182',
          dark: '#7A5A1E',
        },
        terracotta: {
          DEFAULT: '#B55239',
          dark: '#8F3F2B',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          dark: '#F1EBE0',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
