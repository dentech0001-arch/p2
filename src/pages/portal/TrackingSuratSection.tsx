import React, { useState } from "react";
import { TrackingSurat } from "../../components/ui/TrackingSurat";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";

export const TrackingSuratSection: React.FC = () => {
  const { session } = useAuth();
  const { suratList } = useDesaData();
  const [search, setSearch] = useState("");
  const [filterTahap, setFilterTahap] = useState<"semua" | "proses" | "selesai">("semua");

  const warga = session?.warga;
  const suratMilikWarga = suratList.filter((s) => s.pemohon.nik === warga?.nik);

  const filtered = suratMilikWarga.filter((s) => {
    const matchQuery =
      !search.trim() ||
      s.nomorTiket.toLowerCase().includes(search.toLowerCase()) ||
      s.jenisSurat.toLowerCase().includes(search.toLowerCase()) ||
      s.keperluan.toLowerCase().includes(search.toLowerCase());
    const matchTahap =
      filterTahap === "semua"
        ? true
        : filterTahap === "selesai"
        ? s.tahap === 4
        : s.tahap < 4;
    return matchQuery && matchTahap;
  });

  return (
    <div className="space-y-5">
      <div className="bg-white p-4 rounded-card border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nomor tiket atau jenis surat..."
          className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm w-full sm:w-72 focus:outline-desa-blue"
        />

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "semua", label: `Semua (${suratMilikWarga.length})` },
            { id: "proses", label: `Dalam Proses (${suratMilikWarga.filter((s) => s.tahap < 4).length})` },
            { id: "selesai", label: `Selesai (${suratMilikWarga.filter((s) => s.tahap === 4).length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilterTahap(item.id as "semua" | "proses" | "selesai")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filterTahap === item.id
                  ? "bg-desa-blue text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-8 rounded-card border border-slate-200 text-center text-sm text-slate-500">
          Belum ada pengajuan surat yang sesuai dengan filter Anda.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5 items-start">
          {filtered.map((s) => (
            <div key={s._id} className="space-y-2.5">
              <TrackingSurat
                judulSurat={`${s.jenisSurat} (${s.nomorTiket})`}
                tanggal={`${s.tanggal} • ${s.keperluan}`}
                currentStep={s.tahap}
              />

              {(Object.keys(s.dataTambahan).length > 0 || s.dokumenSyarat.length > 0) && (
                <div className="bg-white px-5 py-4 rounded-card border border-slate-200 space-y-2.5 text-xs">
                  {Object.keys(s.dataTambahan).length > 0 && (
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-500 uppercase text-[11px]">Rincian Isian</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50 p-2.5 rounded border border-slate-100">
                        {Object.entries(s.dataTambahan).map(([k, v]) => (
                          <p key={k} className="text-slate-700">
                            <span className="font-semibold">{k}:</span> {v}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {s.dokumenSyarat.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-slate-500 mr-1">Syarat terlampir:</span>
                      {s.dokumenSyarat.map((dok) => (
                        <span
                          key={dok.namaSyarat}
                          className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded"
                        >
                          {dok.namaSyarat} ({dok.namaFile})
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
