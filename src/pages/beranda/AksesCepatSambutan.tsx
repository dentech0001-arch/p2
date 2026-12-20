import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";

export const AksesCepatSambutan: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { desaSettings } = useDesaData();
  const baseSuratRoute = session?.role === "warga" ? "/portal" : "/login";

  const quickLinks = [
    { kode: "SP-KTP", label: "Pengantar e-KTP", desc: "Pembuatan & perpanjangan KTP" },
    { kode: "SP-KK", label: "Perubahan Kartu Keluarga", desc: "Penambahan anggota / pisah KK" },
    { kode: "SKD", label: "Surat Keterangan Domisili", desc: "Domisili tempat tinggal warga" },
    { kode: "SKU", label: "Surat Keterangan Usaha", desc: "Syarat pengajuan KUR & usaha" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-slate-200 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h2 className="font-heading text-lg font-bold text-desa-dark">Akses Cepat Layanan Surat</h2>
            <Link to="/layanan" className="text-xs font-semibold text-desa-blue hover:underline">
              22 Layanan →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {quickLinks.map((item) => (
              <button
                key={item.kode}
                onClick={() => navigate(`${baseSuratRoute}?surat=${item.kode}`)}
                className="w-full py-2.5 text-left flex items-center justify-between gap-3 group transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[11px] font-semibold bg-slate-100 border border-slate-200 text-desa-dark px-2 py-0.5 rounded shrink-0">
                    {item.kode}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-desa-dark group-hover:text-desa-blue truncate transition">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
                  </div>
                </div>
                <span className="text-slate-400 group-hover:text-desa-blue text-sm">→</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate(baseSuratRoute)}
          className="w-full bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold py-2.5 px-4 rounded-md text-sm transition"
        >
          Ajukan Surat Online
        </button>
      </div>

      <div className="lg:col-span-7 bg-white p-6 rounded-lg border border-slate-200 flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <h2 className="font-heading text-lg font-bold text-desa-dark">
            Sambutan Kepala Desa
          </h2>
          <Link to="/profil" className="text-xs font-semibold text-desa-blue hover:underline">
            Profil Pemerintahan →
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          <img
            src={desaSettings.fotoKadesUrl}
            alt={desaSettings.namaKades}
            className="w-28 h-36 rounded-lg object-cover object-top border border-slate-200 shrink-0"
          />

          <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed flex-1">
            "{desaSettings.sambutanKades}"
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-heading text-base font-bold text-desa-dark">
              {desaSettings.namaKades}
            </p>
            <p className="text-xs text-slate-500">Kepala {desaSettings.namaDesa}</p>
          </div>
          <Link
            to="/profil"
            className="text-xs font-semibold border border-slate-300 hover:bg-slate-50 text-desa-dark px-3 py-1.5 rounded-md transition"
          >
            Struktur & Lembaga Desa
          </Link>
        </div>
      </div>
    </section>
  );
};
