import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudAnggaranView: React.FC = () => {
  const { anggaranList, updateAnggaran, importCsvCollection } = useDesaData();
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
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Daftar realisasi anggaran APBDes yang ditampilkan pada halaman Data & Transparansi.
        </p>
        <ExportButtons
          collectionName="anggaran_desa"
          csvRows={csvRows}
          onImportRows={(rows) => importCsvCollection("anggaran_desa", rows)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {anggaranList.map((item) => (
          <div key={item._id} className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-desa-blue">{item.title}</p>
              <span className="text-caption font-mono text-slate-500">TA {item.tahun}</span>
            </div>
            {editingId === item._id ? (
              <div className="space-y-2">
                <input value={nominalInput} onChange={(e) => setNominalInput(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm font-bold bg-white" />
                <input value={descInput} onChange={(e) => setDescInput(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-xs bg-white" />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      updateAnggaran(item._id, nominalInput, descInput);
                      setEditingId(null);
                    }}
                    className="bg-desa-blue hover:bg-desa-blueDeep text-white px-3 py-1.5 rounded-md text-xs font-semibold"
                  >
                    Simpan
                  </button>
                  <button onClick={() => setEditingId(null)} className="bg-white border border-slate-300 text-desa-dark px-3 py-1.5 rounded-md text-xs font-semibold">
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-xl font-bold text-desa-dark">{item.nominal}</p>
                <p className="text-xs text-slate-600">{item.desc}</p>
                <button
                  onClick={() => {
                    setEditingId(item._id);
                    setNominalInput(item.nominal);
                    setDescInput(item.desc);
                  }}
                  className="text-desa-blue hover:underline text-xs font-semibold"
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
