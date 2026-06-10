/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        academy: {
          bg: '#050816',
          panel: '#0B1020',
          muted: '#111827',
          line: '#1F2A44',
          blue: '#3B82F6',
          violet: '#8B5CF6',
          green: '#10B981',
        },
      },
      boxShadow: {
        glow: '0 0 32px rgba(59, 130, 246, 0.25)',
      },
    },
  },
  plugins: [],
};
