/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#153D2E',
          dark: '#102B22',
          light: '#1E523E',
        },
        cream: {
          DEFAULT: '#F6F4EC',
          50: '#FAF9F4',
          100: '#F6F4EC',
          200: '#EAE6D7',
        },
        olive: {
          DEFAULT: '#71815B',
          dark: '#576545',
          light: '#8B9B74',
        },
        gold: {
          DEFAULT: '#C4A36A',
          light: '#D7BA86',
          dark: '#A4844C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'hero-xl': ['clamp(2.25rem, 5.6vw, 5.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.2rem, 3.9vw, 3.6rem)', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.65rem, 2.6vw, 2.35rem)', { lineHeight: '1.16', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        container: '1320px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
