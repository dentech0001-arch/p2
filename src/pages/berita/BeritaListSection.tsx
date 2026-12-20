import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const BeritaListSection: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { beritaList } = useDesaData();
  const [kategoriFilter, setKategoriFilter] = useState("Semua");
  const query = (searchParams.get("q") || "").toLowerCase();

  const kategoriOptions = ["Semua", "Pemerintahan", "Ekonomi", "Kesehatan", "Pembangunan"];

  const filteredBerita = beritaList.filter((b) => {
    const matchQuery =
      !query ||
      b.judul.toLowerCase().includes(query) ||
      b.ringkasan.toLowerCase().includes(query);
    const matchKategori = kategoriFilter === "Semua" || b.kategori === kategoriFilter;
    return matchQuery && matchKategori;
  });

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {kategoriOptions.map((kat) => (
            <button
              key={kat}
              onClick={() => setKategoriFilter(kat)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                kategoriFilter === kat
                  ? "bg-desa-blue text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        {query && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Filter: "{query}"</span>
            <button
              onClick={() => setSearchParams({})}
              className="font-semibold text-desa-orange hover:underline"
            >
              Reset
            </button>
          </div>
        )}
      </div>

      {filteredBerita.length === 0 ? (
        <div className="bg-white p-6 rounded-lg border border-slate-200 text-sm text-slate-600">
          Tidak ada berita yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBerita.map((b) => (
            <article
              key={b._id}
              className="bg-white rounded-lg border border-slate-200 hover:border-slate-300 transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                {b.gambar && (
                  <img
                    src={b.gambar}
                    alt={b.judul}
                    className="w-full h-44 object-cover bg-slate-100 border-b border-slate-100"
                  />
                )}

                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-desa-blue">{b.kategori}</span> • {b.tanggal}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-desa-dark leading-snug">
                    <Link to={`/berita/${b._id}`} className="hover:text-desa-blue transition">
                      {b.judul}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3">{b.ringkasan}</p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-2 border-t border-slate-100">
                <Link to={`/berita/${b._id}`} className="text-xs font-semibold text-desa-blue hover:underline">
                  Baca selengkapnya →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
