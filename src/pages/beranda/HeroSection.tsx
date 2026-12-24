import { useState } from "react";
import { MapPin } from "lucide-react";
import { useDesaData } from "../../context/DesaDataContext";

export function HeroSection() {
  const { desaSettings: desa } = useDesaData();
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const photo = desa.heroFotoUrl && desa.heroFotoUrl !== failedPhoto;

  return (
    <section aria-labelledby="judul-beranda" className="relative bg-desa-blueDeep text-white overflow-hidden">
      <div className="page-width">
        <div className="py-7 md:py-10 lg:py-12 md:w-[45%] [overflow-wrap:anywhere]">
          <p className="flex items-center gap-2 text-sm font-medium text-blue-50">
            <MapPin size={17} className="text-desa-orange shrink-0" />
            {desa.kecamatan}, {desa.kabupaten}
          </p>
          <h1 id="judul-beranda" className="mt-4 font-display font-semibold text-balance leading-[1.04] text-[2.55rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.1rem] tracking-tight">
            {desa.heroJudul}
          </h1>
          <p className="mt-4 text-blue-50 max-w-md text-base lg:text-lg leading-relaxed">
            {desa.heroSubjudul}
          </p>
          <p className="mt-5 lg:mt-7 text-sm font-semibold flex flex-wrap items-center gap-3">
            {desa.jumlahDusun}<span className="w-1 h-1 rounded-full bg-desa-orange" />
            {desa.jumlahRw}<span className="w-1 h-1 rounded-full bg-desa-orange" />{desa.jumlahRt}
          </p>
        </div>
      </div>
      <div className="relative md:absolute md:inset-y-0 md:right-0 md:w-1/2">
        <div aria-hidden="true" className="hidden md:block absolute right-full w-7 h-full bg-[url('/kawung.svg')] bg-[length:28px] opacity-45" />
        <img
          src={photo ? desa.heroFotoUrl : "/ilustrasi/sawah.webp"}
          srcSet={photo ? undefined : "/ilustrasi/sawah-kecil.webp 896w, /ilustrasi/sawah.webp 1672w"}
          sizes="(min-width: 768px) 50vw, 100vw"
          onError={() => setFailedPhoto(desa.heroFotoUrl)}
          alt={photo ? `Wilayah ${desa.namaDesa}` : "Ilustrasi petani berjalan melintasi sawah menuju desa di kaki gunung"}
          className="w-full aspect-[16/9] md:h-full md:absolute object-cover"
          width={1672}
          height={941}
        />
      </div>
    </section>
  );
}
