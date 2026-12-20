import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { BeritaItem } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { AddIconButton, AdminModal } from "../../../components/ui/AdminModal";

export const CrudBeritaView: React.FC = () => {
  const { beritaList, tambahBerita, editBerita, hapusBerita, importCsvCollection } = useDesaData();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("Pemerintahan");
  const [penulis, setPenulis] = useState("Admin Pemerintah Desa");
  const [gambar, setGambar] = useState("");
  const [ringkasan, setRingkasan] = useState("");
  const [isiText, setIsiText] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setJudul("");
    setKategori("Pemerintahan");
    setPenulis("Admin Pemerintah Desa");
    setGambar("");
    setRingkasan("");
    setIsiText("");
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleEdit = (b: BeritaItem) => {
    setEditingId(b._id);
    setJudul(b.judul);
    setKategori(b.kategori);
    setPenulis(b.penulis || "Admin Pemerintah Desa");
    setGambar(b.gambar || "");
    setRingkasan(b.ringkasan);
    setIsiText((b.isi || []).join("\n\n"));
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isi = isiText
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const payload = {
      judul,
      kategori,
      penulis,
      gambar: gambar.trim() || undefined,
      ringkasan,
      isi: isi.length > 0 ? isi : [ringkasan],
    };

    if (editingId) {
      editBerita(editingId, payload);
    } else {
      tambahBerita(payload);
    }
    setModalOpen(false);
    resetForm();
  };

  const csvRows = beritaList.map((b) => ({
    _id: b._id,
    slug: b.slug,
    judul: b.judul,
    kategori: b.kategori,
    penulis: b.penulis || "-",
    tanggal: b.tanggal,
    ringkasan: b.ringkasan,
    updatedAt: b.updatedAt,
  }));

  return (
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-base text-desa-dark">
          Daftar Berita Terbit ({beritaList.length})
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="berita_desa"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("berita_desa", rows)}
          />
          <AddIconButton onClick={openAddModal} title="Tulis Berita Baru" />
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Artikel Berita" : "Tulis Berita Baru"}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Judul Berita" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="w-full p-2.5 border border-slate-300 rounded-md text-sm bg-white">
            <option>Pemerintahan</option>
            <option>Ekonomi</option>
            <option>Kesehatan</option>
            <option>Pembangunan</option>
          </select>
          <input value={penulis} onChange={(e) => setPenulis(e.target.value)} placeholder="Penulis / Bidang" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input value={gambar} onChange={(e) => setGambar(e.target.value)} placeholder="URL Foto Cover (opsional)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
          <textarea value={ringkasan} onChange={(e) => setRingkasan(e.target.value)} rows={2} placeholder="Ringkasan singkat berita..." className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <textarea value={isiText} onChange={(e) => setIsiText(e.target.value)} rows={4} placeholder="Isi lengkap artikel berita..." className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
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
            <button type="submit" className="bg-desa-blue hover:bg-desa-blueDeep text-white px-4 py-2 rounded-md text-xs font-semibold">
              {editingId ? "Simpan Perubahan" : "Publikasikan Berita"}
            </button>
          </div>
        </form>
      </AdminModal>

      <div className="divide-y divide-slate-200">
        {beritaList.map((b) => (
          <div key={b._id} className="py-3 flex justify-between items-start gap-4">
            <div className="min-w-0">
              <span className="text-xs font-bold text-desa-blue">
                {b.kategori} • {b.tanggal} {b.penulis ? `• ${b.penulis}` : ""}
              </span>
              <h4 className="font-semibold text-desa-dark">{b.judul}</h4>
              <p className="text-xs text-slate-600 mt-1">{b.ringkasan}</p>
            </div>
            <div className="space-x-2 whitespace-nowrap">
              <button onClick={() => handleEdit(b)} className="text-desa-blue text-xs font-semibold hover:underline">Edit</button>
              <button onClick={() => hapusBerita(b._id)} className="text-red-600 text-xs font-semibold hover:underline">Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
