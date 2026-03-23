/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f1f8f3',
          100: '#def0e2',
          200: '#bee0c8',
          300: '#91c8a4',
          400: '#5eaa79',
          500: '#3e8f5a',
          600: '#2e7246',
          700: '#265b39',
          800: '#21492f',
          900: '#1c3d28',
          950: '#0e2217',
        }
      }
    },
  },
  plugins: [],
}
