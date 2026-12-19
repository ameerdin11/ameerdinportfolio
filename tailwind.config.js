/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        frost: "#E9EEF0",
        ink: "#0E1A22",
        forest: { DEFAULT: "#0B5D3B", dark: "#084A2F", light: "#D4E6DC" },
        rec: "#E5383B",
        mist: "#C3CED3",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
