/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        desa: {
          white: "#FFFFFF",
          canvas: "#F5F8FD",
          dark: "#102849",
          blue: "#1154B4",
          blueDeep: "#0A397F",
          blueLight: "#EFF6FF",
          blueSky: "#C6DCFA",
          orange: "#B94306",
          orangeBright: "#9C3504",
          orangeAccent: "#FF923D",
          orangeSoft: "#FFF4E9",
        },
      },
      fontSize: {
        caption: ["0.75rem", "1.1rem"],
        xs: ["0.8125rem", "1.2rem"],
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', "sans-serif"],
        sans: ['"Public Sans"', "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
