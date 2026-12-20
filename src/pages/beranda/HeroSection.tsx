import React, { useState } from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const HeroSection: React.FC = () => {
  const { desaSettings } = useDesaData();
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const showPhoto = desaSettings.heroFotoUrl && failedPhoto !== desaSettings.heroFotoUrl;

  return (
    <section
      aria-labelledby="judul-beranda"
      className="relative isolate overflow-hidden bg-desa-blueDeep bg-gradient-to-br from-desa-dark via-desa-blueDeep to-desa-blue text-white"
    >
      <div
        aria-hidden="true"
        className="absolute -z-10 -right-32 -bottom-80 h-[38rem] w-[38rem] rounded-full border border-white/10 bg-white/5 ring-[72px] ring-white/5"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-4 lg:space-y-5">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-100">
            <span aria-hidden="true" className="w-9 h-1 rounded-full bg-desa-orange shrink-0" />
            Portal Resmi Pemerintah {desaSettings.namaDesa}
          </p>
          <h1 id="judul-beranda" className="font-heading text-balance text-3xl sm:text-4xl lg:text-[44px] leading-tight lg:leading-[1.15] font-bold tracking-tight">
            {desaSettings.heroJudul}
          </h1>
          <p className="text-[15px] sm:text-base text-blue-50 max-w-xl leading-relaxed">
            {desaSettings.heroSubjudul}
          </p>
        </div>

        <figure className="lg:col-span-5 rounded-2xl overflow-hidden bg-white shadow-lg">
          <img
            src={showPhoto ? desaSettings.heroFotoUrl : "/desa.svg"}
            onError={() => setFailedPhoto(desaSettings.heroFotoUrl)}
            alt={showPhoto ? `Wilayah ${desaSettings.namaDesa}` : "Ilustrasi desa"}
            className="w-full aspect-[16/9] sm:max-h-80 lg:aspect-[3/2] object-cover"
          />
          <figcaption className="px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
            <span className="font-semibold text-desa-dark">{desaSettings.kecamatan}, {desaSettings.kabupaten}</span>
            <span className="text-slate-500">
              {desaSettings.jumlahDusun} • {desaSettings.jumlahRw} • {desaSettings.jumlahRt}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
