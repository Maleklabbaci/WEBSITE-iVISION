module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './App.tsx',
    './index.tsx',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        md: '2rem',
        lg: '4.5rem',
      },
    },
    extend: {
      colors: {
        navy: '#071E47',
        'brand-blue': '#0554F9',
        'brand-white': '#FFFFFF',
        'brand-gray': '#30466B',
        'brand-dark': '#071E47',
        'brand-accent': '#0554F9',
        'brand-paper': '#FFFFFF',
        'brand-border': '#D2E6FA',
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Noto Kufi Arabic"', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Noto Kufi Arabic"', 'sans-serif'],
        arabic: ['"Noto Kufi Arabic"', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Noto Kufi Arabic"', 'serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
