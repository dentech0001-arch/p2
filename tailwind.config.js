/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: { 500: "#52647A" },
        desa: {
          white: "#FFFFFF",
          canvas: "#F6F8FB",
          laut: "#124989",
          dark: "#102845",
          blue: "#1255AF",
          blueDeep: "#10396F",
          blueLight: "#EBF4FF",
          blueSky: "#BDD6F4",
          field: "#77889D",
          orange: "#FF952F",
          orangeHover: "#FFAA55",
          orangeEdge: "#B94B08",
        },
      },
      fontSize: {
        caption: ["0.75rem", "1.1rem"],
        xs: ["0.8125rem", "1.2rem"],
      },
      fontFamily: {
        heading: ['"Public Sans"', "sans-serif"],
        display: ['"Source Serif 4"', "Georgia", "serif"],
        sans: ['"Public Sans"', "sans-serif"],
      },
      borderRadius: {
        card: "8px",
      },
    },
  },
  plugins: [],
};
