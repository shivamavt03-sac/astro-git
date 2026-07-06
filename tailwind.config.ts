import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: { DEFAULT: '#07080F', deep: '#0B1026', card: '#10142B' },
        midnight: '#131A3A',
        astral: { DEFAULT: '#7C6CF0', bright: '#A08BFF', dim: '#4B3FA6' },
        stardust: { DEFAULT: '#E5B85C', soft: '#F2D89B' },
        moonlight: '#F4F3FA'
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      backgroundImage: {
        aurora:
          'radial-gradient(60% 80% at 20% 0%, rgba(124,108,240,0.28) 0%, transparent 60%), radial-gradient(50% 70% at 85% 10%, rgba(229,184,92,0.16) 0%, transparent 60%), radial-gradient(70% 90% at 50% 100%, rgba(75,63,166,0.22) 0%, transparent 65%)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease-out both',
        shimmer: 'shimmer 2.4s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    }
  },
  plugins: []
};
export default config;
