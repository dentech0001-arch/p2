import { DaftarProduk } from "./DaftarProduk";
import React, { useState } from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const LapakUmkmGrid: React.FC = () => {
  const { umkmList } = useDesaData();
  const [search, setSearch] = useState("");
  const [kategoriFilter, setKategoriFilter] = useState("Semua");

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
      <h2 className="sr-only">Katalog produk warga</h2>
      <div className="pb-5 border-b-2 border-desa-dark flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Cari produk atau pelaku UMKM" placeholder="Cari produk atau pelaku UMKM"
          className="px-3.5 py-2 border border-slate-300 rounded-md text-sm w-full sm:w-72 focus:outline-desa-blue"
        />

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setKategoriFilter(cat)}
              aria-pressed={kategoriFilter === cat}
              className="choice px-3 py-2 rounded-md text-sm"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border border-slate-200 text-center text-sm text-slate-500">
          Belum ada produk UMKM yang sesuai dengan pencarian Anda.
        </div>
      ) : (
        <DaftarProduk produk={filtered} />
      )}
    </section>
  );
};
