import React, { useState } from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const LapakUmkmGrid: React.FC = () => {
  const { umkmList } = useDesaData();
  const [search, setSearch] = useState("");
  const [kategoriFilter, setKategoriFilter] = useState("Semua");

  const fotoMap: Record<string, string> = {
    Kuliner: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
    Herbal: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
    Kerajinan: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
    Pertanian: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
  };

  const categories = ["Semua", "Kuliner", "Herbal", "Kerajinan", "Pertanian"];

  const filtered = umkmList.filter((produk) => {
    const matchCat = kategoriFilter === "Semua" || produk.kategori === kategoriFilter;
    const matchQuery =
      !search.trim() ||
      produk.nama.toLowerCase().includes(search.toLowerCase()) ||
      produk.penjual.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <section className="space-y-5">
      <div className="bg-white p-4 rounded-card border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama produk atau pelaku UMKM..."
          className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm w-full sm:w-72 focus:outline-desa-blue"
        />

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setKategoriFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                kategoriFilter === cat
                  ? "bg-desa-orange text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-8 rounded-card border border-slate-200 text-center text-sm text-slate-500">
          Belum ada produk UMKM yang sesuai dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((produk) => (
            <div
              key={produk._id}
              className="group bg-white rounded-card border border-slate-200 hover:border-desa-orange shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-slate-100 overflow-hidden relative">
                  <img
                    src={fotoMap[produk.kategori] || fotoMap.Kuliner}
                    alt={produk.nama}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-xs font-semibold px-2.5 py-0.5 rounded">
                    {produk.kategori}
                  </span>
                </div>

                <div className="p-5 space-y-1.5">
                  <h3 className="font-heading text-lg font-bold text-desa-dark">{produk.nama}</h3>
                  <p className="text-base font-extrabold text-desa-orange">{produk.harga}</p>
                  {produk.deskripsi && <p className="text-xs text-slate-600 line-clamp-2">{produk.deskripsi}</p>}
                  <p className="text-xs text-slate-500 pt-1">
                    Unit Usaha: <strong>{produk.penjual}</strong>
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/${produk.wa}?text=Halo%20${encodeURIComponent(produk.penjual)},%20saya%20tertarik%20membeli%20${encodeURIComponent(produk.nama)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold py-2.5 rounded-lg text-xs transition"
                >
                  Hubungi Penjual via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
