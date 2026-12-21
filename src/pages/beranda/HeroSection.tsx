import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { useDesaData } from "../../context/DesaDataContext";

export const HeroSection: React.FC = () => {
  const { desaSettings: desa } = useDesaData();
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const showPhoto = desa.heroFotoUrl && failedPhoto !== desa.heroFotoUrl;

  return (
    <section aria-labelledby="judul-beranda" className="relative overflow-hidden bg-desa-laut text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:flex items-center gap-10">
        <div className="pt-8 md:py-14 lg:py-16 space-y-4 md:w-1/2 [overflow-wrap:anywhere]">
          <p className="flex items-center gap-2 text-sm text-blue-50">
            <MapPin size={17} className="text-desa-orange" />{desa.kecamatan}, {desa.kabupaten}
          </p>
          <h1 id="judul-beranda" className="font-display font-semibold text-balance leading-[1.08] text-4xl md:text-5xl lg:text-[3.5rem]">
            {desa.heroJudul}
          </h1>
          <p className="text-blue-50 max-w-md text-base lg:text-lg leading-relaxed">{desa.heroSubjudul}</p>
          <p className="text-sm font-semibold flex items-center gap-3 pt-1">
            {desa.jumlahDusun}<span className="h-1 w-1 bg-desa-orange rounded-full" />
            {desa.jumlahRw}<span className="h-1 w-1 bg-desa-orange rounded-full" />{desa.jumlahRt}
          </p>
        </div>
        {showPhoto && (
          <img
            src={desa.heroFotoUrl} onError={() => setFailedPhoto(desa.heroFotoUrl)}
            alt={`Wilayah ${desa.namaDesa}`}
            className="my-8 w-full md:w-[45%] aspect-video rounded-lg object-cover"
          />
        )}
      </div>
      {!showPhoto && (
        <img src="/bentang-desa.svg" alt="" className="ml-auto w-full max-w-[680px] md:absolute md:max-w-[1000px] md:w-[56%] md:h-full right-0 bottom-0 object-contain object-right-bottom" />
      )}
    </section>
  );
};
