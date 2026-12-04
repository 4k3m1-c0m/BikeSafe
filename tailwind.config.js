/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 950: '#10251f', 900: '#17352b', 800: '#21483a', 700: '#2d604d' },
        lime: { 400: '#b7ed75', 500: '#9bd957' }
      },
      boxShadow: { soft: '0 18px 50px rgba(16, 37, 31, .09)' }
    }
  },
  plugins: []
}
