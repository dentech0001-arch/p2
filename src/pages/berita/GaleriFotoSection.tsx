import { Foto } from "../../components/ui/Foto";
import React from "react";

export const GaleriFotoSection: React.FC = () => {
  const galeriItems = [
    {
      judul: "Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes)",
      tanggal: "14 Oktober 2026",
      foto: "/ilustrasi/musyawarah.webp",
    },
    {
      judul: "Panen Raya Padi Organik Kelompok Tani Makmur",
      tanggal: "02 Oktober 2026",
      foto: "/ilustrasi/sawah.webp",
    },
    {
      judul: "Pelayanan Kesehatan Posyandu Balita & Lansia",
      tanggal: "25 September 2026",
      foto: "/ilustrasi/posyandu.webp",
    },
    {
      judul: "Bazar Produk Unggulan UMKM & BUMDes",
      tanggal: "18 September 2026",
      foto: "/ilustrasi/pelatihan.webp",
    },
  ];

  return (
    <section>
      <div className="section-heading">
        <h2 className="section-title">Galeri kegiatan</h2>
        <span className="text-sm text-slate-500">Ilustrasi kegiatan warga</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
        {galeriItems.map(item => (
          <figure key={item.judul}>
            <Foto src={item.foto} alt="" className="w-full aspect-[3/2] object-cover" />
            <figcaption className="mt-3 space-y-1">
              <p className="text-xs text-slate-500">{item.tanggal}</p>
              <p className="font-semibold text-sm sm:text-base leading-snug">{item.judul}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
