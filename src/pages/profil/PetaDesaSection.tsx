import React, { useState } from "react";
import { useDesaData } from "../../context/DesaDataContext";

interface WilayahDusun {
  id: string;
  nama: string;
  rwRange: string;
  jumlahKk: number;
  potensi: string;
  fasilitas: string[];
  koordinatLabel: string;
  color: string;
}

const DUSUN_DATA: WilayahDusun[] = [
  {
    id: "dusun-1",
    nama: "Dusun I Sukamaju",
    rwRange: "RW 01 – RW 04 (16 RT)",
    jumlahKk: 365,
    potensi: "Sentra Padi Organik & Kuliner UMKM",
    fasilitas: ["Balai Desa & Kantor Pelayanan", "Puskesmas Pembantu", "2 SD Negeri", "Pasar Desa"],
    koordinatLabel: "Sektor Utara",
    color: "#1154B4",
  },
  {
    id: "dusun-2",
    nama: "Dusun II Mekarsari",
    rwRange: "RW 05 – RW 08 (16 RT)",
    jumlahKk: 350,
    potensi: "Sentra Perdagangan & Kerajinan Bambu",
    fasilitas: ["Gerai BUMDes & KOPDes", "1 SMP Negeri & 1 SD", "4 Posyandu", "Lapangan Olahraga"],
    koordinatLabel: "Sektor Tengah",
    color: "#E6600A",
  },
  {
    id: "dusun-3",
    nama: "Dusun III Harapan",
    rwRange: "RW 09 – RW 12 (16 RT)",
    jumlahKk: 330,
    potensi: "Perkebunan Madu Hutan & Agro-Wisata",
    fasilitas: ["Sentra Tani Hutan", "1 SD & 2 PAUD", "4 Posyandu", "Embung Irigasi Desa"],
    koordinatLabel: "Sektor Selatan",
    color: "#102849",
  },
];

export const PetaDesaSection: React.FC = () => {
  const { desaSettings } = useDesaData();
  const [selectedId, setSelectedId] = useState<string>("dusun-1");
  const activeDusun = DUSUN_DATA.find((d) => d.id === selectedId) || DUSUN_DATA[0];

  return (
    <section className="bg-white p-6 rounded-card border border-slate-200 space-y-6">
      <div className="flex flex-wrap justify-between items-end gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-desa-orange">
            Kewilayahan & Infrastruktur
          </span>
          <h2 className="font-heading text-[26px] font-bold text-desa-dark">
            Peta Wilayah & Sebaran Dusun
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Klik wilayah dusun pada peta skematik untuk melihat potensi unggulan dan fasilitas umum {desaSettings.namaDesa}.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DUSUN_DATA.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedId === d.id
                  ? "bg-desa-blue text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {d.nama}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Peta Skematik Interaktif Wilayah Desa (7 kolom) */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-card p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-caption text-slate-500 font-medium">
            <span>Utara: {desaSettings.batasUtara}</span>
            <span>Luas: {desaSettings.luasWilayah}</span>
          </div>

          <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
            <svg viewBox="0 0 600 320" className="w-full h-auto block" role="img" aria-label="Peta Skematik Dusun Desa">
              {/* Latar Wilayah */}
              <rect x="0" y="0" width="600" height="320" fill="#F8FAFC" />

              {/* Dusun I (Utara / Kiri Atas) */}
              <g onClick={() => setSelectedId("dusun-1")} className="cursor-pointer">
                <path
                  d="M24,24 L310,24 L290,155 L24,155 Z"
                  fill={selectedId === "dusun-1" ? "#DCEBFF" : "#EFF6FF"}
                  stroke={selectedId === "dusun-1" ? "#1154B4" : "#88B6F7"}
                  strokeWidth={selectedId === "dusun-1" ? 3 : 1.5}
                />
                <text x="50" y="62" fill="#0A397F" fontSize="14" fontWeight="700">
                  Dusun I Sukamaju
                </text>
                <text x="50" y="82" fill="#475569" fontSize="11">
                  RW 01–04 • Balai Desa & Pasar
                </text>
                <circle cx="195" cy="118" r="7" fill="#1154B4" />
                <text x="208" y="122" fill="#102849" fontSize="10" fontWeight="600">
                  Balai Desa
                </text>
              </g>

              {/* Dusun II (Tengah / Kanan) */}
              <g onClick={() => setSelectedId("dusun-2")} className="cursor-pointer">
                <path
                  d="M318,24 L576,24 L576,210 L300,210 L298,155 Z"
                  fill={selectedId === "dusun-2" ? "#FFE2CA" : "#FFF4E9"}
                  stroke={selectedId === "dusun-2" ? "#E6600A" : "#FFAB73"}
                  strokeWidth={selectedId === "dusun-2" ? 3 : 1.5}
                />
                <text x="345" y="70" fill="#9C3504" fontSize="14" fontWeight="700">
                  Dusun II Mekarsari
                </text>
                <text x="345" y="90" fill="#475569" fontSize="11">
                  RW 05–08 • Sentra UMKM & BUMDes
                </text>
                <circle cx="435" cy="140" r="7" fill="#E6600A" />
                <text x="448" y="144" fill="#102849" fontSize="10" fontWeight="600">
                  Gerai BUMDes
                </text>
              </g>

              {/* Dusun III (Selatan / Bawah) */}
              <g onClick={() => setSelectedId("dusun-3")} className="cursor-pointer">
                <path
                  d="M24,163 L292,163 L295,218 L576,218 L576,296 L24,296 Z"
                  fill={selectedId === "dusun-3" ? "#DCE7F2" : "#EFF4F9"}
                  stroke={selectedId === "dusun-3" ? "#102849" : "#94B0C7"}
                  strokeWidth={selectedId === "dusun-3" ? 3 : 1.5}
                />
                <text x="50" y="232" fill="#102849" fontSize="14" fontWeight="700">
                  Dusun III Harapan
                </text>
                <text x="50" y="252" fill="#475569" fontSize="11">
                  RW 09–12 • Agro-Wisata & Perkebunan
                </text>
                <circle cx="385" cy="256" r="7" fill="#102849" />
                <text x="398" y="260" fill="#102849" fontSize="10" fontWeight="600">
                  Embung & Agro-Wisata
                </text>
              </g>

              {/* Jalan Poros Utama Desa */}
              <path
                d="M15,159 L585,159"
                stroke="#475569"
                strokeWidth="4"
                strokeDasharray="8 5"
              />
              <text x="195" y="152" fill="#334155" fontSize="10" fontWeight="600">
                Jalan Poros Utama Desa
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 text-caption text-slate-500">
            <span>Barat: <strong className="text-desa-dark">{desaSettings.batasBarat}</strong></span>
            <span className="text-center">Selatan: <strong className="text-desa-dark">{desaSettings.batasSelatan}</strong></span>
            <span className="text-right">Timur: <strong className="text-desa-dark">{desaSettings.batasTimur}</strong></span>
          </div>
        </div>

        {/* Panel Detail Dusun Terpilih (5 kolom) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-card p-5 space-y-4 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ backgroundColor: activeDusun.color }}
                className="text-white text-caption font-bold uppercase px-2.5 py-0.5 rounded"
              >
                {activeDusun.koordinatLabel}
              </span>
              <span className="text-xs font-mono font-semibold text-slate-500">
                {activeDusun.rwRange}
              </span>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-desa-dark">{activeDusun.nama}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Perkiraan Jumlah KK: <strong className="text-desa-dark">{activeDusun.jumlahKk} KK</strong>
              </p>
            </div>

            <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1">
              <p className="text-caption font-bold uppercase text-desa-orange">Potensi Unggulan Wilayah</p>
              <p className="text-sm font-semibold text-desa-dark">{activeDusun.potensi}</p>
            </div>

            <div className="space-y-2">
              <p className="text-caption font-bold uppercase text-slate-500">Fasilitas & Sarana Umum</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {activeDusun.fasilitas.map((fas) => (
                  <li key={fas} className="bg-white px-3 py-2 rounded-md border border-slate-200 text-slate-700 font-medium">
                    • {fas}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-desa-blueLight/70 border border-desa-blueSky rounded-card p-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-caption text-slate-500">Total Dusun</p>
              <p className="font-heading font-bold text-base text-desa-dark">{desaSettings.jumlahDusun}</p>
            </div>
            <div>
              <p className="text-caption text-slate-500">Total RW</p>
              <p className="font-heading font-bold text-base text-desa-dark">{desaSettings.jumlahRw}</p>
            </div>
            <div>
              <p className="text-caption text-slate-500">Total RT</p>
              <p className="font-heading font-bold text-base text-desa-dark">{desaSettings.jumlahRt}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
