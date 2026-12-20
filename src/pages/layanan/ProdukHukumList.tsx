import React, { useState } from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const ProdukHukumList: React.FC = () => {
  const { hukumList } = useDesaData();
  const [kategori, setKategori] = useState("Semua");

  const filterList = ["Semua", "Peraturan Desa", "Peraturan Kepala Desa", "Keputusan Kepala Desa"];
  const filtered =
    kategori === "Semua" ? hukumList : hukumList.filter((h) => h.kategori === kategori);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {filterList.map((kat) => (
          <button
            key={kat}
            onClick={() => setKategori(kat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              kategori === kat
                ? "bg-desa-blue text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {kat}
          </button>
        ))}
      </div>

      <div className="bg-desa-white rounded-card border border-slate-200 divide-y divide-slate-100">
        {filtered.map((hukum) => (
          <div key={hukum._id} className="p-4 sm:px-5 flex flex-wrap justify-between items-center gap-4">
            <div className="space-y-0.5 max-w-2xl">
              <span className="text-caption font-bold uppercase text-desa-orange">
                {hukum.kategori} • {hukum.tahun}
              </span>
              <h3 className="font-bold text-desa-dark text-sm sm:text-base">
                {hukum.nomor} — {hukum.judul}
              </h3>
              {hukum.ringkasan && <p className="text-xs text-slate-500">{hukum.ringkasan}</p>}
            </div>
            <button
              onClick={() => alert(`Mengunduh dokumen: ${hukum.nomor} - ${hukum.judul}`)}
              className="bg-desa-blueLight text-desa-blue font-semibold px-3.5 py-2 rounded-lg text-xs hover:bg-blue-100 shrink-0"
            >
              Unduh PDF
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
