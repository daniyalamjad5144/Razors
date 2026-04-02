export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#111",
        accent: "#e63946", // or #39FF14
        "accent-dark": "#b02a35",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Barlow Condensed", "sans-serif"],
      },
    },
  },
  plugins: [],
}
