/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          800: '#1E293B',
          700: '#1E293B',
          600: '#334155',
        },
        navy: {
          DEFAULT: '#172554',
          800: '#1E2F6B',
          700: '#253B82',
          600: '#334B96',
        },
        /* Text tokens. High-contrast slate scale across white, slate (#F8FAFC), stone (#F4F5F7), and mint (#E7F4EB). */
        body: '#334155',
        muted: '#334155',
        subtle: '#475569',
        paper: '#F8FAFC',
        stone: '#F4F5F7',
        line: '#E2E8F0',
        green: {
          DEFAULT: '#059669',
          600: '#059669',
          700: '#047857',
          400: '#34D399',
          300: '#6EE7B7',
        },
        mint: {
          DEFAULT: '#E7F4EB',
          200: '#D3EBDC',
          300: '#BCE2CB',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,18,32,0.05), 0 10px 28px -18px rgba(11,18,32,0.22)',
        lift: '0 28px 70px -36px rgba(11,18,32,0.4)',
      },
      maxWidth: {
        shell: '1280px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-panel': {
          '0%': { opacity: '0', transform: 'translateY(-6px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-panel': 'slide-panel 0.2s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
