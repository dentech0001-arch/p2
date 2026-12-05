import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { WargaProfile } from "../../../types/desa";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudPendudukView: React.FC = () => {
  const { wargaList, tambahWarga, editWarga, hapusWarga } = useDesaData();
  const [search, setSearch] = useState("");
  const [editingNik, setEditingNik] = useState<string | null>(null);

  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [noKk, setNoKk] = useState("");
  const [alamat, setAlamat] = useState("");
  const [rtRw, setRtRw] = useState("RT 01 / RW 01");
  const [dusun, setDusun] = useState("Dusun I Sukamaju");
  const [noHp, setNoHp] = useState("0812-0000-0000");

  const resetForm = () => {
    setEditingNik(null);
    setNama("");
    setNik("");
    setNoKk("");
    setAlamat("");
    setRtRw("RT 01 / RW 01");
    setDusun("Dusun I Sukamaju");
    setNoHp("0812-0000-0000");
  };

  const handleEditClick = (w: WargaProfile) => {
    setEditingNik(w.nik);
    setNama(w.nama);
    setNik(w.nik);
    setNoKk(w.noKk);
    setAlamat(w.alamat);
    setRtRw(w.rtRw);
    setDusun(w.dusun);
    setNoHp(w.noHp);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNik) {
      editWarga(editingNik, { nama, nik, noKk, alamat, rtRw, dusun, noHp });
    } else {
      tambahWarga({
        nama,
        nik,
        noKk,
        alamat,
        rtRw,
        dusun,
        noHp,
        statusBansos: "Tidak Terdaftar (Mandiri)",
      });
    }
    resetForm();
  };

  const filtered = wargaList.filter(
    (w) =>
      w.nama.toLowerCase().includes(search.toLowerCase()) ||
      w.nik.includes(search) ||
      w.noKk.includes(search) ||
      w.dusun.toLowerCase().includes(search.toLowerCase())
  );

  const csvRows = filtered.map((w) => ({
    _id: w._id,
    nik: w.nik,
    noKk: w.noKk,
    nama: w.nama,
    alamat: w.alamat,
    rtRw: w.rtRw,
    dusun: w.dusun,
    noHp: w.noHp,
    jumlahAnggotaKeluarga: w.anggotaKeluarga.length,
    updatedAt: w.updatedAt,
  }));

  return (
    <div className="grid lg:grid-cols-3 gap-5 items-start">
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg border border-slate-200 space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
          <h3 className="font-semibold text-base text-desa-dark">
            {editingNik ? "Edit Data Penduduk" : "Tambah Penduduk"}
          </h3>
          {editingNik && (
            <button type="button" onClick={resetForm} className="text-xs text-slate-500 underline">
              Batal
            </button>
          )}
        </div>

        <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Lengkap" className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
        <input value={nik} maxLength={16} onChange={(e) => setNik(e.target.value)} placeholder="NIK (16 Digit)" className="w-full p-2 border border-slate-300 rounded-md text-sm font-mono" required />
        <input value={noKk} maxLength={16} onChange={(e) => setNoKk(e.target.value)} placeholder="Nomor KK (16 Digit)" className="w-full p-2 border border-slate-300 rounded-md text-sm font-mono" required />
        <input value={alamat} onChange={(e) => setAlamat(e.target.value)} placeholder="Alamat Lengkap" className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
        <div className="grid grid-cols-2 gap-2">
          <input value={rtRw} onChange={(e) => setRtRw(e.target.value)} placeholder="RT / RW" className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
          <input value={dusun} onChange={(e) => setDusun(e.target.value)} placeholder="Dusun" className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
        </div>
        <input value={noHp} onChange={(e) => setNoHp(e.target.value)} placeholder="Nomor HP" className="w-full p-2 border border-slate-300 rounded-md text-sm" required />

        <button type="submit" className="w-full bg-desa-blue hover:bg-desa-blueDeep text-white py-2 rounded-md text-sm font-semibold">
          {editingNik ? "Simpan Perubahan" : "Simpan Data Penduduk"}
        </button>
      </form>

      <div className="lg:col-span-2 bg-white p-5 rounded-lg border border-slate-200 space-y-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, NIK, KK, atau dusun..."
            className="px-3 py-2 border border-slate-300 rounded-md text-sm flex-1 min-w-[200px]"
          />
          <ExportButtons collectionName="warga" documents={filtered} csvRows={csvRows} />
        </div>

        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-700 border-y border-slate-200 text-xs uppercase">
              <th className="p-3">Nama & NIK</th>
              <th className="p-3">No. KK & Kontak</th>
              <th className="p-3">Alamat</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((w) => (
              <tr key={w._id} className="hover:bg-slate-50">
                <td className="p-3">
                  <p className="font-semibold text-desa-dark">{w.nama}</p>
                  <p className="text-xs font-mono text-slate-500">{w.nik}</p>
                </td>
                <td className="p-3 text-xs">
                  <p className="font-mono text-slate-700">{w.noKk}</p>
                  <p className="text-slate-500">{w.noHp}</p>
                </td>
                <td className="p-3 text-xs">
                  <p className="text-slate-700">{w.alamat}</p>
                  <p className="text-slate-500">{w.rtRw} - {w.dusun}</p>
                </td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  <button onClick={() => handleEditClick(w)} className="text-desa-blue font-semibold text-xs hover:underline">
                    Edit
                  </button>
                  <button onClick={() => hapusWarga(w.nik)} className="text-red-600 font-semibold text-xs hover:underline">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
