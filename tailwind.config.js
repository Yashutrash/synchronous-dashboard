/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ember: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#ff5a1f',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          glow: 'rgba(255, 90, 31, 0.25)',
          dark: '#0e1015',
          surface: '#161822',
          card: '#1c1e2b',
          border: '#2a2d3e'
        },
        fluenta: {
          bg: '#f3f4f8',
          card: '#ffffff',
          darkBg: '#12141c',
          darkCard: '#1a1d28',
          darkBorder: '#272a3b'
        }
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem'
      },
      boxShadow: {
        'fluenta': '0 10px 30px -5px rgba(0, 0, 0, 0.04), 0 4px 12px -2px rgba(0, 0, 0, 0.02)',
        'fluenta-hover': '0 20px 40px -10px rgba(0, 0, 0, 0.08), 0 6px 16px -3px rgba(0, 0, 0, 0.03)',
        'ember-glow': '0 0 25px -3px rgba(255, 90, 31, 0.3)',
        'ember-card': '0 12px 36px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
      }
    },
  },
  plugins: [],
}
