/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        blue: {
          DEFAULT: '#1E90FF',
          dim: '#1a7de0',
        },
        dark: {
          DEFAULT: '#060c14',
          2: '#0b1523',
          3: '#0f1d30',
          card: '#101e30',
        }
      }
    },
  },
  plugins: [],
}
