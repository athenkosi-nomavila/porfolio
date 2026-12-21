/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#17332B",
          card: "#234A3F",
          line: "#5C7A70",
        },
        sand: "#F4E4CB",
        cream: "#FFF8EE",
        ink: "#F7EBDD",
        muted: "#CDBFAE",
        warm: "#E8925F",
        rust: "#8A4A2E",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
