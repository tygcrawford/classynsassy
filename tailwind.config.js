/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./scripts/**/*.js"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D6B370",
          light: "#E6CD9C",
          dark: "#B8954F",
        },
        ink: {
          DEFAULT: "#0E0D0C",
          800: "#171513",
          700: "#211E1B",
          600: "#2E2A26",
        },
        cream: "#F3EDE3",
      },
      fontFamily: {
        logo: ["WindSong", "cursive"],
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      backgroundImage: {
        hero: "url('../assets/img/hero.jpg')",
      },
    },
  },
};
