/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ptt: {
          green: '#006B3C',
          'green-dark': '#004D2B',
          'green-light': '#00873D',
          yellow: '#F5A623',
        },
      },
    },
  },
  plugins: [],
}
