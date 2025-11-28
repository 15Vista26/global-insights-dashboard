module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Poppins", "sans-serif"],
      },

      colors: {
        // Light Mode Colors
        lightBg: "#f5f6fa",
        lightCard: "#ffffff",
        lightText: "#1e1e1e",

        // Dark Mode Colors
        darkBg: "#0b0f19",
        darkCard: "rgba(255,255,255,0.08)",
        darkText: "#e5e5e5",
      },
    },
  },

  plugins: [],
};
