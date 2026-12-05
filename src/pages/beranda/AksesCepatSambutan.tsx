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
      <div className="lg:col-span-5 bg-white p-6 rounded-card border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-desa-dark">Akses Cepat Surat</h2>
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
                  <span className="font-mono text-[11px] font-bold bg-desa-blueLight text-desa-blue px-2 py-1 rounded shrink-0">
                    {item.kode}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-desa-dark group-hover:text-desa-blue truncate transition">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
                  </div>
                </div>
                <span className="text-slate-400 group-hover:text-desa-orange group-hover:translate-x-0.5 transition text-sm">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate(baseSuratRoute)}
          className="w-full bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition"
        >
          Ajukan Surat Online Sekarang
        </button>
      </div>

      <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-card border border-slate-200 shadow-xs flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-desa-blue bg-desa-blueLight px-2.5 py-1 rounded">
            Sambutan Kepala Desa
          </span>
          <Link to="/profil" className="text-xs font-semibold text-slate-500 hover:text-desa-blue">
            Profil Pemerintahan →
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <div className="shrink-0">
            <img
              src={desaSettings.fotoKadesUrl}
              alt={desaSettings.namaKades}
              className="w-32 h-40 rounded-xl object-cover object-top border-2 border-desa-blueSky shadow-xs"
            />
          </div>

          <blockquote className="text-slate-700 text-[15px] leading-relaxed border-l-2 border-desa-orange pl-4 italic flex-1">
            "{desaSettings.sambutanKades}"
          </blockquote>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-heading text-lg font-bold text-desa-dark">
              {desaSettings.namaKades}
            </p>
            <p className="text-xs text-slate-500">Kepala {desaSettings.namaDesa}</p>
          </div>
          <Link
            to="/profil"
            className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-desa-dark px-3 py-1.5 rounded-lg transition"
          >
            Lihat Struktur & Lembaga
          </Link>
        </div>
      </div>
    </section>
  );
};
