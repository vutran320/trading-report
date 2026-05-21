import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        lotus: {
          300: '#f9a8d4',
          500: '#ec4899',
        },
        sky: {
          300: '#7dd3fc',
          500: '#0ea5e9',
        }
      },
      fontFamily: {
        rounded: ['"Nunito"', 'ui-rounded', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      }
    }
  },
  plugins: []
} satisfies Config
