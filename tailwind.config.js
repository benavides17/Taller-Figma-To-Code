/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E55B4C',
        secondary: '#F9D8D6',
        surface: '#FFFFFF',
        background: '#f9f9f9',
        text: '#2D2D2D',
        accent: '#FFB800',
        pink_bg: '#F9D8D6',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(229, 91, 76, 0.05)',
        'btn': '0 8px 24px rgba(229, 91, 76, 0.2)',
      },
      borderRadius: {
        'card': '16px',
        'pill': '9999px',
      },
      spacing: {
        'safe': '20px',
        'gutter': '12px',
        'section': '32px',
      }
    },
  },
  plugins: [],
}
