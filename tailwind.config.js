/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11100e",
        coal: "#181512",
        ivory: "#f7f0e6",
        cream: "#fffaf2",
        champagne: "#d7b56d",
        clay: "#a86f4d",
        olive: "#72745f"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 18px 70px rgba(215, 181, 109, 0.22)",
        soft: "0 24px 80px rgba(17, 16, 14, 0.14)"
      }
    }
  },
  plugins: []
};
