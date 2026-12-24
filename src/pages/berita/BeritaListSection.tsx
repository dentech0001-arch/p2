import { RingkasanBerita } from "./RingkasanBerita";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const BeritaListSection: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { beritaList } = useDesaData();
  const [kategoriFilter, setKategoriFilter] = useState("Semua");
  const query = (searchParams.get("q") || "").toLowerCase();

  const kategoriOptions = ["Semua", ...new Set(beritaList.map(item => item.kategori))];

  const [utama, ...beritaLain] = beritaList.filter((b) => {
    const matchQuery =
      !query ||
      b.judul.toLowerCase().includes(query) ||
      b.ringkasan.toLowerCase().includes(query);
    const matchKategori = kategoriFilter === "Semua" || b.kategori === kategoriFilter;
    return matchQuery && matchKategori;
  });

  return (
    <section className="space-y-6">
      <h2 className="sr-only">Daftar berita</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-desa-dark pb-4">
        <div className="flex flex-wrap gap-1.5">
          {kategoriOptions.map((kat) => (
            <button
              key={kat}
              onClick={() => setKategoriFilter(kat)}
              aria-pressed={kategoriFilter === kat}
              className="choice px-4 py-2 rounded text-sm"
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
              className="font-semibold text-desa-blue hover:underline"
            >
              Reset
            </button>
          </div>
        )}
      </div>

      {!utama ? (
        <div className="bg-white p-6 rounded-lg border border-slate-200 text-sm text-slate-600">
          Tidak ada berita yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr]">
          <RingkasanBerita berita={utama} utama />
          {beritaLain.length > 0 && (
            <div className="space-y-5 lg:pl-8 lg:border-l border-slate-200">
              {beritaLain.map(item => <RingkasanBerita key={item._id} berita={item} />)}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
