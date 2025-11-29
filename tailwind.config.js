/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'h-tall': { 'raw': '(min-height: 880px)' },
      },
    },
  },
  plugins: [],
}

