import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { PengumumanItem } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudPengumumanView: React.FC = () => {
  const {
    pengumumanList,
    tambahPengumuman,
    editPengumuman,
    hapusPengumuman,
    setPengumumanAktif,
  } = useDesaData();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [aktif, setAktif] = useState(true);

  const resetForm = () => {
    setEditingId(null);
    setJudul("");
    setIsi("");
    setAktif(true);
  };

  const handleEdit = (p: PengumumanItem) => {
    setEditingId(p._id);
    setJudul(p.judul);
    setIsi(p.isi);
    setAktif(p.aktif);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      editPengumuman(editingId, { judul, isi, aktif });
    } else {
      tambahPengumuman({ judul, isi, aktif });
    }
    resetForm();
  };

  const csvRows = pengumumanList.map((p) => ({
    _id: p._id,
    judul: p.judul,
    isi: p.isi,
    tanggal: p.tanggal,
    aktifDiBanner: p.aktif ? "Ya" : "Tidak",
    updatedAt: p.updatedAt,
  }));

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 h-fit">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            {editingId ? "Edit Pengumuman" : "Buat Pengumuman Resmi"}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">
              Batal
            </button>
          )}
        </div>
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          placeholder="Judul Pengumuman"
          className="w-full p-2.5 border rounded-lg text-sm"
          required
        />
        <textarea
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
          rows={4}
          placeholder="Isi pengumuman resmi untuk warga..."
          className="w-full p-2.5 border rounded-lg text-sm"
          required
        />
        <label className="flex items-center gap-2 text-xs font-semibold text-desa-dark">
          <input
            type="checkbox"
            checked={aktif}
            onChange={(e) => setAktif(e.target.checked)}
            className="rounded"
          />
          Tampilkan sebagai Banner Aktif di Beranda
        </label>
        <button type="submit" className="w-full bg-desa-orange text-white py-2.5 rounded-card text-sm font-semibold">
          {editingId ? "Simpan Perubahan" : "+ Terbitkan Pengumuman"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            Daftar Pengumuman ({pengumumanList.length})
          </h3>
          <ExportButtons collectionName="pengumuman_desa" documents={pengumumanList} csvRows={csvRows} />
        </div>

        <div className="divide-y divide-slate-200">
          {pengumumanList.map((p) => (
            <div key={p._id} className="py-3 flex justify-between items-start gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {p.aktif ? (
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-2 py-0.5 rounded">
                      Aktif di Banner
                    </span>
                  ) : (
                    <button
                      onClick={() => setPengumumanAktif(p._id)}
                      className="text-[11px] font-semibold text-desa-blue hover:underline"
                    >
                      Jadikan Banner Aktif
                    </button>
                  )}
                  <span className="text-xs text-slate-500">{p.tanggal}</span>
                </div>
                <h4 className="font-bold text-desa-dark">{p.judul}</h4>
                <p className="text-xs text-slate-600">{p.isi}</p>
              </div>
              <div className="space-x-2 whitespace-nowrap">
                <button onClick={() => handleEdit(p)} className="text-desa-blue text-xs font-semibold hover:underline">
                  Edit
                </button>
                <button onClick={() => hapusPengumuman(p._id)} className="text-red-600 text-xs font-semibold hover:underline">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
