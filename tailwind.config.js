/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#0e2018",
          900: "#15301f",
          800: "#1c4029",
          700: "#265438",
          600: "#316a47",
          500: "#3f8358",
        },
        moss: { 500: "#6f8f5a", 400: "#8aa873", 300: "#a8c190" },
        clay: { 600: "#b65331", 500: "#c8643f", 400: "#d97f54" },
        amber: { 500: "#d99a2b", 400: "#e7b34e" },
        river: { 600: "#3f6f86", 500: "#5b8aa6" },
        cream: { 100: "#fbf8f1", 200: "#f5efe2", 300: "#ece3d0" },
        ink: "#1a1c19",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1200px" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease forwards",
        "slow-zoom": "slow-zoom 20s ease-out forwards",
      },
    },
  },
  plugins: [],
};
