import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { BeritaItem } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudBeritaView: React.FC = () => {
  const { beritaList, tambahBerita, editBerita, hapusBerita } = useDesaData();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("Pemerintahan");
  const [penulis, setPenulis] = useState("Admin Pemerintah Desa");
  const [gambar, setGambar] = useState("");
  const [ringkasan, setRingkasan] = useState("");
  const [isiText, setIsiText] = useState("");

  const handleEdit = (b: BeritaItem) => {
    setEditingId(b._id);
    setJudul(b.judul);
    setKategori(b.kategori);
    setPenulis(b.penulis || "Admin Pemerintah Desa");
    setGambar(b.gambar || "");
    setRingkasan(b.ringkasan);
    setIsiText((b.isi || []).join("\n\n"));
  };

  const resetForm = () => {
    setEditingId(null);
    setJudul("");
    setKategori("Pemerintahan");
    setPenulis("Admin Pemerintah Desa");
    setGambar("");
    setRingkasan("");
    setIsiText("");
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
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 h-fit">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            {editingId ? "Edit Artikel Berita" : "Tulis Berita Baru"}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">
              Batal
            </button>
          )}
        </div>
        <input value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Judul Berita" className="w-full p-2.5 border rounded-lg text-sm" required />
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="w-full p-2.5 border rounded-lg text-sm bg-white">
          <option>Pemerintahan</option>
          <option>Ekonomi</option>
          <option>Kesehatan</option>
          <option>Pembangunan</option>
        </select>
        <input value={penulis} onChange={(e) => setPenulis(e.target.value)} placeholder="Penulis / Bidang" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={gambar} onChange={(e) => setGambar(e.target.value)} placeholder="URL Foto Cover (opsional)" className="w-full p-2.5 border rounded-lg text-sm" />
        <textarea value={ringkasan} onChange={(e) => setRingkasan(e.target.value)} rows={2} placeholder="Ringkasan singkat berita..." className="w-full p-2.5 border rounded-lg text-sm" required />
        <textarea value={isiText} onChange={(e) => setIsiText(e.target.value)} rows={5} placeholder="Isi lengkap artikel berita (pisahkan paragraf dengan Enter)..." className="w-full p-2.5 border rounded-lg text-sm" required />
        <button type="submit" className="w-full bg-desa-blue text-white py-2.5 rounded-card text-sm font-semibold">
          {editingId ? "Simpan Perubahan Berita" : "+ Publikasikan Berita"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-desa-dark">Daftar Berita Terbit ({beritaList.length})</h3>
          <ExportButtons collectionName="berita_desa" documents={beritaList} csvRows={csvRows} />
        </div>
        <div className="divide-y divide-slate-200">
          {beritaList.map((b) => (
            <div key={b._id} className="py-3 flex justify-between items-start gap-4">
              <div>
                <span className="text-xs font-bold text-desa-blue">
                  {b.kategori} • {b.tanggal} {b.penulis ? `• ${b.penulis}` : ""}
                </span>
                <h4 className="font-bold text-desa-dark">{b.judul}</h4>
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
    </div>
  );
};
