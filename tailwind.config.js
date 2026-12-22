/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './animations/**/*.{js,ts,jsx,tsx}',
    './assets/**/*.{js,ts,jsx,tsx}',
    './frontend/**/*.{js,ts,jsx,tsx}',
    './lessons/**/*.{js,ts,jsx,tsx}',
    './projects/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
    './api/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        cyber: {
          bg: '#050814',
          surface: '#0b1024',
          card: '#0f1733',
          cyan: '#00f0ff',
          purple: '#a855f7',
          pink: '#ec4899',
          emerald: '#10b981',
          amber: '#f59e0b',
        },
      },
      boxShadow: {
        neonCyan: '0 0 24px rgba(0, 240, 255, 0.25)',
        neonPurple: '0 0 24px rgba(168, 85, 247, 0.25)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.36)',
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(rgba(0,240,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
