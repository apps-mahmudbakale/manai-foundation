/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#174F91',
          dark: '#123B70',
          navy: '#0B2345',
          light: '#EAF2FB',
        },
        gold: {
          DEFAULT: '#C8A34E',
          dark: '#A9812F',
          soft: '#E8D8AD',
          pale: '#F8F2E5',
        },
        white: {
          DEFAULT: '#FFFFFF',
          soft: '#FAFBFD',
          cool: '#F4F7FB',
        },
        ink: {
          DEFAULT: '#243247',
          muted: '#69778A',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Manrope', 'ui-sans-serif', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.18em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
