/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    fontFamily: {
      logo: ["WindSong"],
      sans: ["Inter", "sans-serif"],
      serif: ["Playfair Display", "serif"],
    },
    extend: {
      backgroundImage: {
        hero: "url('../assets/hero.jpeg')",
        intro: "url('../assets/intro.jpg')",
        location: "url('../assets/location.jpg')",
      },
    },
  },
};
