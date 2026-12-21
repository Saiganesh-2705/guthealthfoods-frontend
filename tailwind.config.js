/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1A4314', dark: '#14360F', light: '#2A5C21', 50: '#EEF4EC' },
        sage: { DEFAULT: '#E4EFE0', deep: '#D4E4CE', soft: '#F1F7EE' },
        terra: { DEFAULT: '#C45328', dark: '#A6421D' },
        gold: { DEFAULT: '#F5C400', deep: '#EAB308' },
        cream: { DEFAULT: '#FDFBF7', warm: '#F8F4EC' },
        roast: { DEFAULT: '#5C3A21', light: '#8A6445' },
      },
      fontFamily: {
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(26,67,20,0.25)',
        lift: '0 24px 50px -18px rgba(26,67,20,0.45)',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 28s linear infinite' },
    },
  },
  plugins: [],
};
