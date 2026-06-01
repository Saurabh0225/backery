/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        caramel: {
          50: '#faf5f0',
          100: '#f3e7db',
          200: '#e5cdb7',
          300: '#d3aa8c',
          400: '#c28766',
          500: '#b56d49',
          600: '#a3573c',
          700: '#874332',
          800: '#6d372b',
          900: '#592f25',
          DEFAULT: '#C68B59'
        },
        cream: {
          50: '#fefdfa',
          100: '#fdfbfa',
          200: '#fbf7f1',
          300: '#faf4e8',
          400: '#f8edd4',
          500: '#FDF6EC', // Primary cream color from prompt
          600: '#f4e5c5',
          700: '#ebd19d',
          800: '#e2be76',
          900: '#dbb056'
        },
        dustyrose: {
          50: '#fbf7f6',
          100: '#f6eeeb',
          200: '#ecdad6',
          300: '#dca19c', // Dusty rose from prompt
          400: '#ca827c',
          500: '#b7655f',
          600: '#a34e48',
          700: '#873d38',
          800: '#6e322d',
          900: '#5c2b27',
          DEFAULT: '#DCA19C'
        },
        chocolate: {
          50: '#f3f1f0',
          100: '#e2dedb',
          200: '#c5bcb7',
          300: '#a4958e',
          400: '#826f67',
          500: '#69554d',
          600: '#54423c',
          700: '#463631',
          800: '#3D251E', // Dark chocolate from prompt
          900: '#2b1a15',
          DEFAULT: '#3D251E'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
