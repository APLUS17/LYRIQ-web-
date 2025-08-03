/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryDark: '#1a1a1a',
        primaryLight: '#ffffff',
        secondary: '#6b7280',
        accentBlue: '#3b82f6',
        accentGreen: '#10b981',
        bgLight: '#f9fafb',
        bgDark: '#111827',
        textLight: '#111827',
        textDark: '#f9fafb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}