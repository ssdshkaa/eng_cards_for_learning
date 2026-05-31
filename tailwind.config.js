/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pokedex: {
          red: '#ee1515',
          darkred: '#cc0000',
        },
        pikachu: {
          yellow: '#ffcb05',
        },
        gameboy: {
          green: '#9bbc0f',
          darkgreen: '#8bac0f',
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
