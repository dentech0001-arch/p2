import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const HeroSearchSection: React.FC = () => {
  const navigate = useNavigate();
  const { desaSettings } = useDesaData();
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const [searchQuery, setSearchQuery] = useState("");

  const showPhoto = desaSettings.heroFotoUrl && failedPhoto !== desaSettings.heroFotoUrl;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/berita?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-balance text-desa-blue">
            Portal Resmi Pemerintah {desaSettings.namaDesa} • {desaSettings.kecamatan}, {desaSettings.kabupaten}
          </p>

          <h1 className="font-heading text-balance text-3xl sm:text-4xl leading-[1.18] font-bold tracking-tight text-desa-dark">
            {desaSettings.heroJudul}
          </h1>

          <p className="text-[15px] sm:text-base text-slate-600 max-w-xl leading-relaxed">
            {desaSettings.heroSubjudul}
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-lg pt-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita, pengumuman, atau informasi desa..."
              className="flex-1 px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-desa-dark placeholder:text-slate-500 text-sm focus:outline-desa-blue"
            />
            <button
              type="submit"
              className="bg-desa-blueDeep hover:bg-desa-dark text-white font-semibold px-5 py-2.5 rounded-md text-sm transition shrink-0"
            >
              Cari
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3 pt-1 max-[359px]:[&>button]:w-full">
            <button
              onClick={() => navigate("/login")}
              className="bg-desa-orangeAccent hover:bg-orange-300 text-desa-dark px-3 sm:px-4 py-2.5 rounded-md text-xs sm:text-sm font-bold transition"
            >
              Ajukan Surat Online
            </button>
            <button
              onClick={() => navigate("/layanan")}
              className="bg-white hover:bg-slate-50 text-desa-dark border border-slate-300 px-3 sm:px-4 py-2.5 rounded-md text-xs sm:text-sm font-bold transition"
            >
              Panduan Syarat Surat
            </button>
            <button
              onClick={() => navigate("/data")}
              className="text-desa-blue hover:underline px-2 py-2 text-xs sm:text-sm font-semibold"
            >
              Transparansi APBDes →
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={showPhoto ? desaSettings.heroFotoUrl : "/desa.svg"}
              onError={() => setFailedPhoto(desaSettings.heroFotoUrl)}
              alt={showPhoto ? `Wilayah ${desaSettings.namaDesa}` : "Ilustrasi desa"}
              className="w-full h-64 sm:h-72 lg:h-80 object-cover"
            />
            <figcaption className="px-4 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-desa-dark">{desaSettings.namaDesa}</span>
              <span className="text-slate-500">
                {desaSettings.jumlahDusun} • {desaSettings.jumlahRw} • {desaSettings.jumlahRt}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
