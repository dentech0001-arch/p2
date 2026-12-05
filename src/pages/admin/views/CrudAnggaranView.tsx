import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudAnggaranView: React.FC = () => {
  const { anggaranList, updateAnggaran } = useDesaData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nominalInput, setNominalInput] = useState("");
  const [descInput, setDescInput] = useState("");

  const csvRows = anggaranList.map((a) => ({
    _id: a._id,
    tahun: a.tahun,
    title: a.title,
    nominal: a.nominal,
    desc: a.desc,
    updatedAt: a.updatedAt,
  }));

  return (
    <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Perbarui realisasi anggaran desa. Nilai ini langsung tampil di menu publik <strong>Data & Transparansi</strong>.
        </p>
        <ExportButtons collectionName="anggaran_desa" documents={anggaranList} csvRows={csvRows} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {anggaranList.map((item) => (
          <div key={item._id} className="p-5 rounded-card border border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-desa-blue">{item.title}</p>
              <span className="text-[11px] font-mono text-slate-400">TA {item.tahun}</span>
            </div>
            {editingId === item._id ? (
              <div className="space-y-2">
                <input value={nominalInput} onChange={(e) => setNominalInput(e.target.value)} className="w-full p-2 border rounded-lg text-sm font-bold" />
                <input value={descInput} onChange={(e) => setDescInput(e.target.value)} className="w-full p-2 border rounded-lg text-xs" />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      updateAnggaran(item._id, nominalInput, descInput);
                      setEditingId(null);
                    }}
                    className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                  >
                    Simpan
                  </button>
                  <button onClick={() => setEditingId(null)} className="bg-slate-300 text-desa-dark px-3 py-1.5 rounded-lg text-xs font-semibold">
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-2xl font-bold text-desa-dark">{item.nominal}</p>
                <p className="text-xs text-slate-600">{item.desc}</p>
                <button
                  onClick={() => {
                    setEditingId(item._id);
                    setNominalInput(item.nominal);
                    setDescInput(item.desc);
                  }}
                  className="bg-desa-blueLight text-desa-blue px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-100"
                >
                  Edit Anggaran
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
