/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF4FF',
          100: '#DBE6FE',
          200: '#BCD0FE',
          300: '#8FADFC',
          400: '#5D82F8',
          500: '#2563EB',
          600: '#1E4FD1',
          700: '#1E40AF',
          800: '#1E3A8A',
          900: '#1B2F6B',
        },
        secondary: '#1E40AF',
        success: { DEFAULT: '#22C55E', bg: '#DCFCE7' },
        warning: { DEFAULT: '#F59E0B', bg: '#FEF3C7' },
        danger: { DEFAULT: '#EF4444', bg: '#FEE2E2' },
        submitted: { DEFAULT: '#2563EB', bg: '#DBEAFE' },
        surface: '#F8FAFC',
        ink: '#0F172A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '14px',
        xl3: '16px',
      },
      boxShadow: {
        glass: '0 8px 32px -8px rgba(30, 64, 175, 0.18)',
        card: '0 2px 12px -2px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 12px 28px -6px rgba(37, 99, 235, 0.22)',
      },
      backdropBlur: { xs: '2px' },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        ringspin: { to: { transform: 'rotate(360deg)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        ringspin: 'ringspin 20s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
