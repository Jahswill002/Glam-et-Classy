import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        noir: 'var(--noir)',
        'noir-mid': 'var(--noir-mid)',
        'noir-light': 'var(--noir-light)',
        creme: 'var(--creme)',
        'creme-mid': 'var(--creme-mid)',
        gold: 'var(--gold)',
        'gold-light': 'var(--gold-light)',
        dust: 'var(--dust)',
        'text-light': 'var(--text-light)',
        'text-mid': 'var(--text-mid)',
        'text-dim': 'var(--text-dim)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.15em',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s ease forwards',
        'fade-in': 'fadeIn 0.9s ease forwards',
        'slide-down': 'slideDown 0.6s ease',
      },
      keyframes: {
        fadeUp: {
          from: {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        fadeIn: {
          from: {
            opacity: '0',
          },
          to: {
            opacity: '1',
          },
        },
        slideDown: {
          from: {
            opacity: '0',
            transform: 'translateY(-10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
