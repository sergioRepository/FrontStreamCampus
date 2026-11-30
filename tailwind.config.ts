// Tokens copiados de design.md §11
import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#0B0A12',
        cinema: '#13111E',
        card: '#1B1829',
        raised: '#262238',
        line: '#34304A',
        ink: { hi: '#F5F3FF', mid: '#B7B2D0', low: '#7C7799' },
        neon: {
          magenta: '#FF2E93',
          cyan: '#22E4FF',
          lime: '#B6FF3B',
          amber: '#FFB020',
          red: '#FF4D4D',
          violet: '#8B5CF6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: { sm: '8px', md: '14px', lg: '20px' },
      boxShadow: {
        'glow-magenta': '0 0 0 1px #FF2E9355, 0 0 24px #FF2E9355',
        'glow-cyan': '0 0 0 1px #22E4FF55, 0 0 24px #22E4FF44',
      },
      backgroundImage: {
        signature: 'linear-gradient(135deg, #FF2E93 0%, #8B5CF6 55%, #22E4FF 100%)',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(.2,.9,.3,1.2)',
        glide: 'cubic-bezier(.4,0,.2,1)',
      },
      keyframes: {
        flicker: {
          '0%,19%,21%,23%,100%': { opacity: '1' },
          '20%,22%': { opacity: '.4' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        flicker: 'flicker 600ms linear 1',
        shimmer: 'shimmer 1.6s infinite',
        rise: 'rise 480ms cubic-bezier(.4,0,.2,1) both',
      },
    },
  },
} satisfies Config
