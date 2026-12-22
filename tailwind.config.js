/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05080A',
          900: '#070B0E',
          850: '#081113',
          800: '#0B1518',
          700: '#102024',
        },
        emerald: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          950: '#022C22',
          DEFAULT: '#10B981',
          bright: '#34D399',
        },
        teal: {
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
          glow: '#0D9488',
        },
        cyan: {
          200: '#A5F3FC',
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          glow: '#22D3EE',
        },
        heading: '#F8FAFC',
        body: '#94A3B8',
      },
      fontFamily: {
        display: ['"Sora Variable"', 'Sora', 'system-ui', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-emerald': '0 0 0 1px rgba(16,185,129,0.25), 0 12px 40px -8px rgba(16,185,129,0.35)',
        'glow-soft': '0 20px 60px -24px rgba(16,185,129,0.28)',
        'glow-cyan': '0 0 0 1px rgba(34,211,238,0.22), 0 12px 44px -10px rgba(34,211,238,0.3)',
        card: '0 24px 70px -32px rgba(0,0,0,0.9), inset 0 1px 0 0 rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(120deg, #34D399 0%, #10B981 38%, #22D3EE 100%)',
        'gradient-brand-soft': 'linear-gradient(120deg, rgba(52,211,153,0.16), rgba(34,211,238,0.12))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(2deg)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          to: { transform: 'rotate(-360deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.92)', opacity: '0.65' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 50%' },
          '100%': { backgroundPosition: '-200% 50%' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-48' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-120%)', opacity: '0' },
          '15%': { opacity: '0.7' },
          '85%': { opacity: '0.7' },
          '100%': { transform: 'translateY(520%)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        'spin-slower': 'spin-slow 48s linear infinite',
        'spin-reverse': 'spin-reverse 34s linear infinite',
        'pulse-ring': 'pulse-ring 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        'dash-flow': 'dash-flow 2.2s linear infinite',
        'scan-line': 'scan-line 5.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
