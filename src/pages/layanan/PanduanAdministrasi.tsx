import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DAFTAR_JENIS_SURAT_DESA } from "../../data/jenisSuratList";
import { useAuth } from "../../context/AuthContext";

export const PanduanAdministrasi: React.FC = () => {
  const { session } = useAuth();
  const [filterCat, setFilterCat] = useState<string>("Semua");
  const [search, setSearch] = useState("");
  const [openKode, setOpenKode] = useState<string | null>(DAFTAR_JENIS_SURAT_DESA[0].kode);

  const categories = ["Semua", "Kependudukan", "Usaha & Ekonomi", "Sosial & Kesejahteraan", "Pertanahan & Umum"];

  const filtered = DAFTAR_JENIS_SURAT_DESA.filter((item) => {
    const matchCat = filterCat === "Semua" || item.kategori === filterCat;
    const matchQuery =
      !search.trim() ||
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.kode.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  const targetBase = session?.role === "warga" ? "/portal" : "/login";

  return (
    <section className="space-y-4">
      <div className="bg-desa-white p-4 rounded-card border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama atau kode surat (mis: SKU, Domisili)..."
          className="px-3.5 py-2 border border-slate-200 rounded-lg text-sm w-full sm:w-72 focus:outline-desa-blue"
        />

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filterCat === cat
                  ? "bg-desa-blue text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-desa-white rounded-card border border-slate-200 divide-y divide-slate-100">
        {filtered.length === 0 ? (
          <div className="p-6 text-sm text-slate-500 text-center">
            Tidak ada layanan surat yang cocok dengan pencarian "{search}".
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openKode === item.kode;
            return (
              <div key={item.kode} className="p-4 sm:px-5">
                <button
                  type="button"
                  onClick={() => setOpenKode(isOpen ? null : item.kode)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold bg-desa-blueLight text-desa-blue px-2 py-0.5 rounded">
                      {item.kode}
                    </span>
                    <span className="font-heading font-bold text-sm sm:text-base text-desa-dark">
                      {item.nama}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block text-caption font-semibold text-slate-500">
                      {item.syarat.length} syarat
                    </span>
                    <span className="text-xs font-bold text-desa-orange">
                      {isOpen ? "Tutup ▲" : "Syarat ▼"}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase text-slate-400">
                        Persyaratan ({item.kategori}):
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {item.syarat.map((s) => (
                          <li
                            key={s}
                            className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md"
                          >
                            ✓ {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`${targetBase}?surat=${encodeURIComponent(item.kode)}`}
                      className="bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold px-4 py-2 rounded-lg text-xs transition shrink-0"
                    >
                      Ajukan Surat →
                    </Link>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
