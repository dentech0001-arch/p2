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
    <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
      <div className="space-y-4">
        <div className="flex flex-wrap justify-between items-end gap-2">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-desa-dark">
              Berita & Kegiatan Desa
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">Publikasi terbaru kegiatan pemerintahan dan masyarakat.</p>
          </div>
          <Link to="/berita" className="text-desa-blue font-semibold text-xs sm:text-sm hover:underline">
            Semua berita →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {beritaList.slice(0, 3).map((item, idx) => (
            <article
              key={item._id}
              className="bg-white rounded-lg border border-slate-200 hover:border-slate-300 transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={item.gambar || beritaFotos[idx % beritaFotos.length]}
                  alt={item.judul}
                  className="w-full h-44 object-cover bg-slate-100 border-b border-slate-100"
                />
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-desa-blue">{item.kategori}</span> • {item.tanggal}
                  </p>
                  <h3 className="font-heading text-base font-bold text-desa-dark leading-snug">
                    <Link to={`/berita/${item._id}`} className="hover:text-desa-blue transition">
                      {item.judul}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{item.ringkasan}</p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-2 border-t border-slate-100">
                <Link to={`/berita/${item._id}`} className="text-xs font-semibold text-desa-blue hover:underline">
                  Baca selengkapnya →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap justify-between items-end gap-2">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-desa-dark">
              Produk UMKM Warga
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">Etalase usaha mikro dan hasil komoditas desa.</p>
          </div>
          <Link to="/potensi" className="text-desa-blue font-semibold text-xs sm:text-sm hover:underline">
            Semua produk →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {umkmList.slice(0, 3).map((produk, idx) => (
            <div
              key={produk._id}
              className="bg-white rounded-lg border border-slate-200 hover:border-slate-300 transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={umkmFotos[idx % umkmFotos.length]}
                  alt={produk.nama}
                  className="w-full h-40 object-cover bg-slate-100 border-b border-slate-100"
                />
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-medium text-slate-500">{produk.kategori}</p>
                  <h3 className="font-heading text-base font-bold text-desa-dark">{produk.nama}</h3>
                  <p className="text-desa-blueDeep font-bold text-base">{produk.harga}</p>
                  <p className="text-xs text-slate-500">Penjual: {produk.penjual}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/${produk.wa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center border border-slate-300 hover:border-desa-blue hover:text-desa-blue text-desa-dark font-semibold py-2 rounded-md text-xs transition"
                >
                  Hubungi Penjual
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
