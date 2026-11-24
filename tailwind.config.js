/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          DEFAULT: '#2E4036',
          50: '#F4F7F5',
          100: '#E3EBE6',
          200: '#C2D4C9',
          300: '#97B3A2',
          400: '#648A74',
          500: '#3D5C4B',
          600: '#2E4036', // Primary Mousse
          700: '#23322B',
          800: '#1B2621',
          900: '#141C18',
        },
        clay: {
          DEFAULT: '#CC5833', // Accent Argile
          50: '#FAF1ED',
          100: '#F4DED5',
          200: '#EABCAE',
          300: '#DF9581',
          400: '#D57357',
          500: '#CC5833',
          600: '#B04726',
          700: '#8E381E',
          800: '#6E2C17',
          900: '#4F1F10',
        },
        cream: {
          DEFAULT: '#F2F0E9', // Fond Crème
          50: '#FCFBF9',
          100: '#F7F6F2',
          200: '#F2F0E9',
          300: '#E4DFD3',
          400: '#D2CBB9',
          500: '#BDB39C',
        },
        charcoal: {
          DEFAULT: '#1A1A1A', // Texte/Sombre
          light: '#282828',
          border: '#333333',
          muted: '#8A8A8A',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Outfit', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        dramatic: ['"Cormorant Garamond"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        '2rem': '2rem',
        '2.5rem': '2.5rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'elastic-bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      }
    },
  },
  plugins: [],
}

