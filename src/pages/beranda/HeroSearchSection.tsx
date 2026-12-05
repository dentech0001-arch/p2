import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const HeroSearchSection: React.FC = () => {
  const navigate = useNavigate();
  const { desaSettings } = useDesaData();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/berita?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-desa-blueDeep to-slate-900 text-white border-b border-slate-800">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-desa-orange/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-medium text-amber-200">
            <span>{desaSettings.kecamatan}, {desaSettings.kabupaten}</span>
            <span className="text-white/40">•</span>
            <span>Status IDM: {desaSettings.statusIdm}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] font-extrabold tracking-tight text-white">
            {desaSettings.heroJudul}
          </h1>

          <p className="text-[15px] sm:text-base text-slate-200 max-w-xl leading-relaxed">
            {desaSettings.heroSubjudul}
          </p>

          {/* <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5 max-w-lg pt-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita, agenda, atau informasi desa..."
              className="flex-1 px-4 py-3 rounded-lg bg-white text-desa-dark placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-desa-orange"
            />
            <button
              type="submit"
              className="bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold px-5 py-3 rounded-lg text-sm transition shrink-0 shadow-sm"
            >
              Cari Informasi
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => navigate("/login")}
              className="bg-white hover:bg-slate-100 text-desa-dark px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition shadow-xs"
            >
              Masuk Portal Warga →
            </button>
            <button
              onClick={() => navigate("/layanan")}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition"
            >
              Panduan Syarat Surat
            </button>
            <button
              onClick={() => navigate("/data")}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition"
            >
              Transparansi APBDes
            </button>
          </div> */}
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-800 shadow-2xl">
            <img
              src={desaSettings.heroFotoUrl}
              alt={`Wilayah ${desaSettings.namaDesa}`}
              className="w-full h-64 sm:h-72 lg:h-80 object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent p-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-amber-300">
                    Wilayah Administrasi
                  </p>
                  <p className="font-heading font-bold text-base text-white">
                    {desaSettings.namaDesa}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-200 font-medium">
                  <p>{desaSettings.jumlahDusun} • {desaSettings.jumlahRw}</p>
                  <p className="text-slate-400">{desaSettings.jumlahRt} Aktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
