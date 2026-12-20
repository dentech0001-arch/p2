import React from "react";

export const GaleriFotoSection: React.FC = () => {
  const galeriItems = [
    {
      judul: "Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes)",
      tanggal: "14 Oktober 2026",
      foto: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=600&q=80",
    },
    {
      judul: "Panen Raya Padi Organik Kelompok Tani Makmur",
      tanggal: "02 Oktober 2026",
      foto: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
    },
    {
      judul: "Pelayanan Kesehatan Posyandu Balita & Lansia",
      tanggal: "25 September 2026",
      foto: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
    },
    {
      judul: "Bazar Produk Unggulan UMKM & BUMDes",
      tanggal: "18 September 2026",
      foto: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="space-y-4">
      <div className="border-b border-slate-200 pb-2">
        <h2 className="font-heading text-[26px] font-bold text-desa-dark">Dokumentasi Kegiatan Desa</h2>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {galeriItems.map((item, idx) => (
          <figure key={idx} className="rounded-card overflow-hidden border border-slate-200 bg-desa-white">
            <div className="h-40 bg-slate-100 overflow-hidden">
              <img src={item.foto} alt={item.judul} className="w-full h-full object-cover" />
            </div>
            <figcaption className="p-3.5 space-y-1">
              <p className="text-caption text-slate-500">{item.tanggal}</p>
              <p className="font-heading font-bold text-sm text-desa-dark leading-snug">{item.judul}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
