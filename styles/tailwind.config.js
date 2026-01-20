/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        drone: '#1E2D3D',
        sensor: '#7EB5C9',
        mid: '#5B8FA6',
        sand: '#D4C5A9',
      },
      fontFamily: {
        heading: ['Squada One', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
