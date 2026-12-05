/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        desa: {
          orange: "#C2410C",       // Terracotta / Oranye Hangat (nyaman di mata, tidak silau)
          orangeBright: "#EA580C", // Oranye Aksi Utama
          orangeSoft: "#FFF7ED",   // Aksen Latar Sangat Lembut
          blueLight: "#F0F5FA",    // Biru Abu Muda (tenang, sangat nyaman dibaca)
          blueSky: "#DCE6F2",      // Garis pembatas lembut
          blue: "#1E40AF",         // Biru Tenang (tautan & data utama)
          blueDeep: "#1E3A8A",     // Biru Tua Elegan
          white: "#FFFFFF",        // Putih Bersih
          canvas: "#F8FAFC",       // Latar Belakang Utama
          dark: "#0F172A",         // Biru Gelap (teks utama)
          gold: "#B45309",         // Emas Tua (tombol login warga)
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
