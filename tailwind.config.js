/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        desa: {
          orange: "#B4690E",       // Emas Hangat / Sovereign Gold-Amber
          orangeBright: "#D97706", // Amber Hover Cerah
          orangeSoft: "#FEF7E6",   // Krem Emas Lembut
          blueLight: "#EDF5F2",    // Hijau Sage Muda (tenang & bersih)
          blueSky: "#C5DFD5",      // Garis pembatas sage lembut
          blue: "#0F6E56",         // Hijau Zamrud Nusantara (warna utama)
          blueDeep: "#0A4F3E",     // Hijau Zamrud Gelap (hover utama)
          white: "#FFFFFF",        // Putih Bersih
          canvas: "#F5F7F6",       // Latar Belakang Utama
          dark: "#0E2233",         // Biru Navy Gelap (teks utama)
          gold: "#B4690E",         // Emas Tua
        },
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
