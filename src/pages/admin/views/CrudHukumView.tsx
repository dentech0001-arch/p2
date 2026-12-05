import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ProdukHukum } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudHukumView: React.FC = () => {
  const { hukumList, tambahHukum, editHukum, hapusHukum } = useDesaData();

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
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSaveHukum} className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 h-fit">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            {editHukumId ? "Edit Produk Hukum" : "Tambah Produk Hukum"}
          </h3>
          {editHukumId && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">
              Batal
            </button>
          )}
        </div>

        <select
          value={kategoriHukum}
          onChange={(e) => setKategoriHukum(e.target.value as ProdukHukum["kategori"])}
          className="w-full p-2.5 border rounded-lg text-sm bg-white"
        >
          <option>Peraturan Desa</option>
          <option>Peraturan Kepala Desa</option>
          <option>Keputusan Kepala Desa</option>
        </select>
        <input
          value={nomorHukum}
          onChange={(e) => setNomorHukum(e.target.value)}
          placeholder="Nomor (mis: Perdes No. 04 Tahun 2026)"
          className="w-full p-2.5 border rounded-lg text-sm"
          required
        />
        <input
          value={judulHukum}
          onChange={(e) => setJudulHukum(e.target.value)}
          placeholder="Tentang / Judul Regulasi"
          className="w-full p-2.5 border rounded-lg text-sm"
          required
        />
        <input
          value={tahunHukum}
          onChange={(e) => setTahunHukum(e.target.value)}
          placeholder="Tahun"
          className="w-full p-2.5 border rounded-lg text-sm"
          required
        />
        <textarea
          value={ringkasanHukum}
          onChange={(e) => setRingkasanHukum(e.target.value)}
          rows={3}
          placeholder="Ringkasan pokok regulasi (opsional)"
          className="w-full p-2.5 border rounded-lg text-sm"
        />
        <button type="submit" className="w-full bg-desa-blue text-white px-4 py-2.5 rounded-card text-sm font-semibold">
          {editHukumId ? "Update Produk Hukum" : "+ Tambah Produk Hukum"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-desa-dark">
            Daftar Produk Hukum (JDIH) ({hukumList.length})
          </h3>
          <ExportButtons collectionName="produk_hukum" documents={hukumList} csvRows={csvRows} />
        </div>

        <div className="divide-y divide-slate-200">
          {hukumList.map((h) => (
            <div key={h._id} className="py-3 flex justify-between items-start gap-4 text-sm">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-desa-orange">
                  {h.kategori} • Tahun {h.tahun}
                </p>
                <p className="font-bold text-desa-dark">{h.nomor}</p>
                <p className="text-slate-700">{h.judul}</p>
                {h.ringkasan && <p className="text-xs text-slate-500 pt-0.5">{h.ringkasan}</p>}
              </div>
              <div className="space-x-2 whitespace-nowrap">
                <button
                  onClick={() => {
                    setEditHukumId(h._id);
                    setKategoriHukum(h.kategori);
                    setNomorHukum(h.nomor);
                    setJudulHukum(h.judul);
                    setTahunHukum(h.tahun);
                    setRingkasanHukum(h.ringkasan || "");
                  }}
                  className="text-desa-blue text-xs font-semibold hover:underline"
                >
                  Edit
                </button>
                <button onClick={() => hapusHukum(h._id)} className="text-red-600 text-xs font-semibold hover:underline">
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
