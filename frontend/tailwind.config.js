/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      colors: {
        midnight: {
          950: '#070B19',
          900: '#0B1124',
          850: '#0F172E',
          800: '#131C3A',
          700: '#1B274F',
        },
        reflectra: {
          indigo: '#6366F1',
          violet: '#8B5CF6',
          lavender: '#C4B5FD',
          blue: '#60A5FA',
          mint: '#34D399',
          amber: '#FBBF24',
          rose: '#FB7185',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(99, 102, 241, 0.35)',
        'glow-violet': '0 0 50px -12px rgba(139, 92, 246, 0.4)',
        glass: '0 8px 32px rgba(2, 6, 23, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
