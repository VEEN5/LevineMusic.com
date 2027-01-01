/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#080706",
        ivory: "#f4eee6",
        gold: "#c6a36a",
        oxblood: "#8a2424",
      },
    },
  },
  plugins: [],
};
