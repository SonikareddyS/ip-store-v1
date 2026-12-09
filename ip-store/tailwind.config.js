/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#090D16',
          800: '#0F172A',
          700: '#1E293B',
          600: '#334155',
        },
        navy: {
          DEFAULT: '#090D16',
          800: '#111827',
          700: '#1E293B',
          600: '#334155',
        },
        /* Text tokens. High-contrast slate scale across white, slate (#F8FAFC), stone (#F1F5F9), and mint (#ECFDF5). */
        body: '#334155',
        muted: '#475569',
        subtle: '#64748B',
        paper: '#F8FAFC',
        stone: '#F1F5F9',
        line: '#E2E8F0',
        green: {
          DEFAULT: '#059669',
          600: '#059669',
          700: '#047857',
          400: '#34D399',
          300: '#6EE7B7',
        },
        mint: {
          DEFAULT: '#ECFDF5',
          200: '#D1FAE5',
          300: '#A7F3D0',
        },
      },
      fontFamily: {
        display: [
          'Plus Jakarta Sans',
          'DM Sans',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        sans: [
          'DM Sans',
          'Plus Jakarta Sans',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(9, 13, 22, 0.04), 0 8px 24px -16px rgba(9, 13, 22, 0.14)',
        lift: '0 24px 60px -28px rgba(9, 13, 22, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.06)',
      },
      maxWidth: {
        shell: '1280px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.34, 1.36, 0.64, 1)',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translate3d(0, 6px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'slide-panel': {
          '0%': { opacity: '0', transform: 'translate3d(0, -6px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.38s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.24s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-panel': 'slide-panel 0.24s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
