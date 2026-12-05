import React from "react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const BeritaLapakPreview: React.FC = () => {
  const { beritaList, umkmList } = useDesaData();

  const beritaFotos = [
    "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
  ];

  const umkmFotos = [
    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
      <div className="space-y-5">
        <div className="flex flex-wrap justify-between items-end gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-desa-orange">Kabar Terkini</p>
            <h2 className="font-heading text-2xl font-bold text-desa-dark">Berita & Kegiatan Desa</h2>
          </div>
          <Link to="/berita" className="text-desa-blue font-semibold text-sm hover:underline">
            Semua berita →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {beritaList.slice(0, 3).map((item, idx) => (
            <article
              key={item._id}
              className="group bg-white rounded-card border border-slate-200 hover:border-desa-blue shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-slate-100 overflow-hidden relative">
                  <img
                    src={item.gambar || beritaFotos[idx % beritaFotos.length]}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-desa-blue text-[11px] font-bold px-2.5 py-0.5 rounded shadow-xs">
                    {item.kategori}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-400">
                    {item.tanggal} {item.penulis ? `• ${item.penulis}` : ""}
                  </p>
                  <h3 className="font-heading text-base font-bold text-desa-dark leading-snug">
                    <Link to={`/berita/${item._id}`} className="group-hover:text-desa-blue transition">
                      {item.judul}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{item.ringkasan}</p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 border-t border-slate-100">
                <Link to={`/berita/${item._id}`} className="text-xs font-bold text-desa-orange hover:underline">
                  Baca selengkapnya →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap justify-between items-end gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-desa-orange">Ekonomi Warga</p>
            <h2 className="font-heading text-2xl font-bold text-desa-dark">Lapak UMKM Unggulan</h2>
          </div>
          <Link to="/potensi" className="text-desa-blue font-semibold text-sm hover:underline">
            Semua produk →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {umkmList.slice(0, 3).map((produk, idx) => (
            <div
              key={produk._id}
              className="group bg-white rounded-card border border-slate-200 hover:border-desa-orange shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-40 bg-slate-100 overflow-hidden relative">
                  <img
                    src={umkmFotos[idx % umkmFotos.length]}
                    alt={produk.nama}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded">
                    {produk.kategori}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-heading text-base font-bold text-desa-dark">{produk.nama}</h3>
                  <p className="text-desa-orange font-extrabold text-base">{produk.harga}</p>
                  <p className="text-xs text-slate-500">Penjual: {produk.penjual}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/${produk.wa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center bg-desa-blueLight hover:bg-desa-blue text-desa-blue hover:text-white font-semibold py-2 rounded-lg text-xs transition"
                >
                  Hubungi Penjual via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
