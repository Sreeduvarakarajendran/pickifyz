/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E70B8',
          blueDark: '#134e82',
          green: '#449C42',
          greenHover: '#368234',
          iceBg: '#EEF6FB',
          cardBg: '#F7FAFC',
          softText: '#4A5568',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
