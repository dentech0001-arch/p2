import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ProdukHukum } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { AddIconButton, AdminModal } from "../../../components/ui/AdminModal";

export const CrudHukumView: React.FC = () => {
  const { hukumList, tambahHukum, editHukum, hapusHukum, importCsvCollection } = useDesaData();

  const [modalOpen, setModalOpen] = useState(false);
  const [editHukumId, setEditHukumId] = useState<string | null>(null);
  const [kategoriHukum, setKategoriHukum] = useState<ProdukHukum["kategori"]>("Peraturan Desa");
  const [nomorHukum, setNomorHukum] = useState("");
  const [judulHukum, setJudulHukum] = useState("");
  const [tahunHukum, setTahunHukum] = useState("2026");
  const [ringkasanHukum, setRingkasanHukum] = useState("");

  const resetForm = () => {
    setEditHukumId(null);
    setKategoriHukum("Peraturan Desa");
    setNomorHukum("");
    setJudulHukum("");
    setTahunHukum("2026");
    setRingkasanHukum("");
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleEdit = (h: ProdukHukum) => {
    setEditHukumId(h._id);
    setKategoriHukum(h.kategori);
    setNomorHukum(h.nomor);
    setJudulHukum(h.judul);
    setTahunHukum(h.tahun);
    setRingkasanHukum(h.ringkasan || "");
    setModalOpen(true);
  };

  const handleSaveHukum = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      kategori: kategoriHukum,
      nomor: nomorHukum,
      judul: judulHukum,
      tahun: tahunHukum,
      ringkasan: ringkasanHukum.trim() || undefined,
    };

    if (editHukumId) {
      editHukum(editHukumId, payload);
    } else {
      tambahHukum(payload);
    }
    setModalOpen(false);
    resetForm();
  };

  const csvRows = hukumList.map((h) => ({
    _id: h._id,
    kategori: h.kategori,
    nomor: h.nomor,
    judul: h.judul,
    tahun: h.tahun,
    ringkasan: h.ringkasan || "-",
    updatedAt: h.updatedAt,
  }));

  return (
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-base text-desa-dark">
          Daftar Produk Hukum (JDIH) ({hukumList.length})
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="produk_hukum"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("produk_hukum", rows)}
          />
          <AddIconButton onClick={openAddModal} title="Tambah Produk Hukum" />
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editHukumId ? "Edit Produk Hukum" : "Tambah Produk Hukum"}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleSaveHukum} className="space-y-3">
          <select
            value={kategoriHukum}
            onChange={(e) => setKategoriHukum(e.target.value as ProdukHukum["kategori"])}
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm bg-white"
          >
            <option>Peraturan Desa</option>
            <option>Peraturan Kepala Desa</option>
            <option>Keputusan Kepala Desa</option>
          </select>
          <input
            value={nomorHukum}
            onChange={(e) => setNomorHukum(e.target.value)}
            placeholder="Nomor (mis: Perdes No. 04 Tahun 2026)"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
            required
          />
          <input
            value={judulHukum}
            onChange={(e) => setJudulHukum(e.target.value)}
            placeholder="Tentang / Judul Regulasi"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
            required
          />
          <input
            value={tahunHukum}
            onChange={(e) => setTahunHukum(e.target.value)}
            placeholder="Tahun"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
            required
          />
          <textarea
            value={ringkasanHukum}
            onChange={(e) => setRingkasanHukum(e.target.value)}
            rows={3}
            placeholder="Ringkasan pokok regulasi (opsional)"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
          />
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
              {editHukumId ? "Update Produk Hukum" : "Simpan Produk Hukum"}
            </button>
          </div>
        </form>
      </AdminModal>

      <div className="divide-y divide-slate-200">
        {hukumList.map((h) => (
          <div key={h._id} className="py-3 flex justify-between items-start gap-4 text-sm">
            <div className="space-y-0.5 min-w-0">
              <p className="text-xs font-bold text-desa-blueDeep">
                {h.kategori} • Tahun {h.tahun}
              </p>
              <p className="font-semibold text-desa-dark">{h.nomor}</p>
              <p className="text-slate-700">{h.judul}</p>
              {h.ringkasan && <p className="text-xs text-slate-500 pt-0.5">{h.ringkasan}</p>}
            </div>
            <div className="space-x-2 whitespace-nowrap">
              <button onClick={() => handleEdit(h)} className="text-desa-blue text-xs font-semibold hover:underline">
                Edit
              </button>
              <button onClick={() => hapusHukum(h._id)} className="text-red-700 text-xs font-semibold hover:underline">
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
