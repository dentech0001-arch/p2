import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { PengumumanItem } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { AddIconButton, AdminModal } from "../../../components/ui/AdminModal";

export const CrudPengumumanView: React.FC = () => {
  const {
    pengumumanList,
    tambahPengumuman,
    editPengumuman,
    hapusPengumuman,
    setPengumumanAktif,
    importCsvCollection,
  } = useDesaData();

  const [modalOpen, setModalOpen] = useState(false);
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

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleEdit = (p: PengumumanItem) => {
    setEditingId(p._id);
    setJudul(p.judul);
    setIsi(p.isi);
    setAktif(p.aktif);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      editPengumuman(editingId, { judul, isi, aktif });
    } else {
      tambahPengumuman({ judul, isi, aktif });
    }
    setModalOpen(false);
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
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-base text-desa-dark">
          Daftar Pengumuman ({pengumumanList.length})
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="pengumuman_desa"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("pengumuman_desa", rows)}
          />
          <AddIconButton onClick={openAddModal} title="Buat Pengumuman Baru" />
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Pengumuman" : "Buat Pengumuman Resmi"}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Judul Pengumuman"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
            required
          />
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            rows={4}
            placeholder="Isi pengumuman resmi untuk warga..."
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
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
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                resetForm();
              }}
              className="px-4 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-600"
            >
              Batal
            </button>
            <button type="submit" className="bg-desa-orange hover:bg-desa-orangeBright text-white px-4 py-2 rounded-md text-xs font-semibold">
              {editingId ? "Simpan Perubahan" : "Terbitkan Pengumuman"}
            </button>
          </div>
        </form>
      </AdminModal>

      <div className="divide-y divide-slate-200">
        {pengumumanList.map((p) => (
          <div key={p._id} className="py-3 flex justify-between items-start gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                {p.aktif ? (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-caption font-bold px-2 py-0.5 rounded">
                    Aktif di Banner
                  </span>
                ) : (
                  <button
                    onClick={() => setPengumumanAktif(p._id)}
                    className="text-caption font-semibold text-desa-blue hover:underline"
                  >
                    Jadikan Banner Aktif
                  </button>
                )}
                <span className="text-xs text-slate-500">{p.tanggal}</span>
              </div>
              <h4 className="font-semibold text-desa-dark">{p.judul}</h4>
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
  );
};
