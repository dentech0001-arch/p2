import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ProdukUMKM } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";
import { AddIconButton, AdminModal } from "../../../components/ui/AdminModal";

export const CrudUmkmView: React.FC = () => {
  const { umkmList, tambahUmkm, editUmkm, hapusUmkm, importCsvCollection } = useDesaData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nama, setNama] = useState("");
  const [gambar, setGambar] = useState("");
  const [harga, setHarga] = useState("");
  const [penjual, setPenjual] = useState("");
  const [wa, setWa] = useState("6281234567890");
  const [kategori, setKategori] = useState("Kuliner");
  const [deskripsi, setDeskripsi] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setNama("");
    setHarga("");
    setGambar("");
    setPenjual("");
    setWa("6281234567890");
    setKategori("Kuliner");
    setDeskripsi("");
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleEdit = (u: ProdukUMKM) => {
    setEditingId(u._id);
    setNama(u.nama);
    setHarga(u.harga);
    setGambar(u.gambar || "");
    setPenjual(u.penjual);
    setWa(u.wa);
    setKategori(u.kategori);
    setDeskripsi(u.deskripsi || "");
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nama, harga, penjual, wa, kategori, gambar: gambar.trim() || undefined, deskripsi: deskripsi.trim() || undefined };
    if (editingId) {
      editUmkm(editingId, payload);
    } else {
      tambahUmkm(payload);
    }
    setModalOpen(false);
    resetForm();
  };

  const csvRows = umkmList.map((u) => ({
    _id: u._id,
    nama: u.nama,
    kategori: u.kategori,
    harga: u.harga,
    gambar: u.gambar ?? "",
    penjual: u.penjual,
    wa: u.wa,
    deskripsi: u.deskripsi || "-",
    updatedAt: u.updatedAt,
  }));

  return (
    <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4 overflow-x-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-base text-desa-dark">Katalog Produk UMKM ({umkmList.length})</h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons
            collectionName="produk_umkm"
            csvRows={csvRows}
            onImportRows={(rows) => importCsvCollection("produk_umkm", rows)}
          />
          <AddIconButton onClick={openAddModal} title="Tambah Produk UMKM" />
        </div>
      </div>

      <AdminModal
        open={modalOpen}
        title={editingId ? "Edit Produk UMKM" : "Tambah Produk UMKM"}
        onClose={() => {
          setModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Produk" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input
            aria-label="URL gambar produk"
            value={gambar}
            onChange={e => setGambar(e.target.value)}
            placeholder="URL gambar produk (opsional)"
            className="w-full p-2.5 border border-slate-300 rounded-md text-sm"
          />
          <input value={harga} onChange={(e) => setHarga(e.target.value)} placeholder="Harga (mis: Rp 20.000)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input value={penjual} onChange={(e) => setPenjual(e.target.value)} placeholder="Nama Pelaku UMKM" className="w-full p-2.5 border border-slate-300 rounded-md text-sm" required />
          <input value={wa} onChange={(e) => setWa(e.target.value)} placeholder="No WhatsApp (628...)" className="w-full p-2.5 border border-slate-300 rounded-md text-sm font-mono" required />
          <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="w-full p-2.5 border border-slate-300 rounded-md text-sm bg-white">
            <option>Kuliner</option>
            <option>Herbal</option>
            <option>Kerajinan</option>
            <option>Pertanian</option>
          </select>
          <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={2} placeholder="Deskripsi singkat produk..." className="w-full p-2.5 border border-slate-300 rounded-md text-sm" />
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
              {editingId ? "Simpan Perubahan" : "Simpan Produk"}
            </button>
          </div>
        </form>
      </AdminModal>

      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-slate-50 text-slate-700 border-y border-slate-200 text-xs uppercase">
            <th className="p-3">Produk</th>
            <th className="p-3">Harga</th>
            <th className="p-3">Penjual & WA</th>
            <th className="p-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {umkmList.map((u) => (
            <tr key={u._id} className="hover:bg-slate-50">
              <td className="p-3">
                <p className="font-semibold text-desa-dark">{u.nama}</p>
                <span className="text-xs text-desa-blue font-semibold">{u.kategori}</span>
              </td>
              <td className="p-3 font-bold text-desa-blueDeep">{u.harga}</td>
              <td className="p-3">
                <p>{u.penjual}</p>
                <p className="text-xs font-mono text-slate-500">{u.wa}</p>
              </td>
              <td className="p-3 text-right space-x-2 whitespace-nowrap">
                <button onClick={() => handleEdit(u)} className="text-desa-blue text-xs font-semibold hover:underline">Edit</button>
                <button onClick={() => hapusUmkm(u._id)} className="text-red-700 text-xs font-semibold hover:underline">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
