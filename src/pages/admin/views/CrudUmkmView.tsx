import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ProdukUMKM } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudUmkmView: React.FC = () => {
  const { umkmList, tambahUmkm, editUmkm, hapusUmkm } = useDesaData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [penjual, setPenjual] = useState("");
  const [wa, setWa] = useState("6281234567890");
  const [kategori, setKategori] = useState("Kuliner");
  const [deskripsi, setDeskripsi] = useState("");

  const handleEdit = (u: ProdukUMKM) => {
    setEditingId(u._id);
    setNama(u.nama);
    setHarga(u.harga);
    setPenjual(u.penjual);
    setWa(u.wa);
    setKategori(u.kategori);
    setDeskripsi(u.deskripsi || "");
  };

  const resetForm = () => {
    setEditingId(null);
    setNama("");
    setHarga("");
    setPenjual("");
    setWa("6281234567890");
    setKategori("Kuliner");
    setDeskripsi("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { nama, harga, penjual, wa, kategori, deskripsi: deskripsi.trim() || undefined };
    if (editingId) {
      editUmkm(editingId, payload);
    } else {
      tambahUmkm(payload);
    }
    resetForm();
  };

  const csvRows = umkmList.map((u) => ({
    _id: u._id,
    nama: u.nama,
    kategori: u.kategori,
    harga: u.harga,
    penjual: u.penjual,
    wa: u.wa,
    deskripsi: u.deskripsi || "-",
    updatedAt: u.updatedAt,
  }));

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 h-fit">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            {editingId ? "Edit Produk UMKM" : "Tambah Produk UMKM"}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">Batal</button>
          )}
        </div>
        <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Produk" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={harga} onChange={(e) => setHarga(e.target.value)} placeholder="Harga (mis: Rp 20.000)" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={penjual} onChange={(e) => setPenjual(e.target.value)} placeholder="Nama Pelaku UMKM" className="w-full p-2.5 border rounded-lg text-sm" required />
        <input value={wa} onChange={(e) => setWa(e.target.value)} placeholder="No WhatsApp (628...)" className="w-full p-2.5 border rounded-lg text-sm font-mono" required />
        <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="w-full p-2.5 border rounded-lg text-sm bg-white">
          <option>Kuliner</option>
          <option>Herbal</option>
          <option>Kerajinan</option>
          <option>Pertanian</option>
        </select>
        <textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={2} placeholder="Deskripsi singkat produk..." className="w-full p-2.5 border rounded-lg text-sm" />
        <button type="submit" className="w-full bg-desa-orange text-white py-2.5 rounded-card text-sm font-semibold">
          {editingId ? "Simpan Perubahan" : "+ Tambah Produk Lapak"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-desa-white p-6 rounded-card border border-slate-200 space-y-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-desa-dark">Katalog Produk UMKM ({umkmList.length})</h3>
          <ExportButtons collectionName="produk_umkm" documents={umkmList} csvRows={csvRows} />
        </div>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-desa-blueLight text-desa-dark">
              <th className="p-3">Produk</th>
              <th className="p-3">Harga</th>
              <th className="p-3">Penjual & WA</th>
              <th className="p-3 text-right">Aksi CRUD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {umkmList.map((u) => (
              <tr key={u._id}>
                <td className="p-3">
                  <p className="font-bold">{u.nama}</p>
                  <span className="text-xs text-desa-blue font-semibold">{u.kategori}</span>
                </td>
                <td className="p-3 font-bold text-desa-orange">{u.harga}</td>
                <td className="p-3">
                  <p>{u.penjual}</p>
                  <p className="text-xs font-mono text-slate-500">{u.wa}</p>
                </td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => handleEdit(u)} className="text-desa-blue text-xs font-semibold hover:underline">Edit</button>
                  <button onClick={() => hapusUmkm(u._id)} className="text-red-600 text-xs font-semibold hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
