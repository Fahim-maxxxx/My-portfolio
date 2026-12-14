/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#efeee9",
      },
      fontFamily: {
        serif: ['"Forum"', "Georgia", "serif"],
        sans: ['"Helvetica Neue ME"', '"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
        script: ['"Pinyon Script"', '"Great Vibes"', "cursive"],
      },
    },
  },
  plugins: [],
};
