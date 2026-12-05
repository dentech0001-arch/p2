import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { useAuth } from "../../../context/AuthContext";
import { DAFTAR_JENIS_SURAT_DESA } from "../../../data/jenisSuratList";
import { StaffRole } from "../../../types/desa";
import { STAFF_ROLE_CONFIG } from "../../../config/staffRoles";
import { ExportButtons } from "../../../components/ui/ExportButtons";

export const CrudSuratView: React.FC = () => {
  const { session } = useAuth();
  const { suratList, ajukanSuratBaru, updateTahapSurat, hapusSurat } = useDesaData();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [pemohonNama, setPemohonNama] = useState("");
  const [pemohonNik, setPemohonNik] = useState("");
  const [selectedKode, setSelectedKode] = useState(DAFTAR_JENIS_SURAT_DESA[0].kode);
  const [keperluan, setKeperluan] = useState("");

  const role: StaffRole = session?.staff?.role || "sekdes";
  const canApproveFinal = STAFF_ROLE_CONFIG[role].canApproveFinalSurat;
  const actorLabel = session?.staff ? `${session.staff.jabatan} (${session.staff.nama})` : STAFF_ROLE_CONFIG[role].label;

  const labelTahap: Record<1 | 2 | 3 | 4, string> = {
    1: "1. Diajukan Warga",
    2: "2. Diverifikasi Petugas",
    3: "3. Diproses Kepala Desa",
    4: "4. Selesai / Siap Diambil",
  };

  const categories = ["Kependudukan", "Usaha & Ekonomi", "Sosial & Kesejahteraan", "Pertanahan & Umum"] as const;

  const filtered = suratList.filter(
    (s) =>
      s.pemohon.nama.toLowerCase().includes(search.toLowerCase()) ||
      s.nomorTiket.toLowerCase().includes(search.toLowerCase()) ||
      s.jenisSurat.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const meta = DAFTAR_JENIS_SURAT_DESA.find((d) => d.kode === selectedKode) || DAFTAR_JENIS_SURAT_DESA[0];
    ajukanSuratBaru({
      pemohon: { nama: pemohonNama, nik: pemohonNik },
      kodeSurat: meta.kode,
      jenisSurat: meta.nama,
      kategoriSurat: meta.kategori,
      keperluan,
      dataTambahan: { sumberInput: "Loket Walk-In Kantor Desa" },
      dokumenSyarat: meta.syarat.map((sy) => ({
        namaSyarat: sy,
        namaFile: "Verifikasi Fisik di Loket",
        terpenuhi: true,
      })),
    });
    setPemohonNama("");
    setPemohonNik("");
    setKeperluan("");
    setShowModal(false);
  };

  const csvRows = filtered.map((s) => ({
    _id: s._id,
    nomorTiket: s.nomorTiket,
    pemohonNama: s.pemohon.nama,
    pemohonNik: s.pemohon.nik,
    kodeSurat: s.kodeSurat,
    jenisSurat: s.jenisSurat,
    keperluan: s.keperluan,
    tanggal: s.tanggal,
    tahap: labelTahap[s.tahap],
    syaratTerpenuhi: s.dokumenSyarat.length,
    updatedAt: s.updatedAt,
  }));

  return (
    <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari No. Tiket, Nama Pemohon, atau Jenis Surat..."
          className="px-4 py-2 border rounded-lg text-sm w-full sm:w-80"
        />
        <div className="flex flex-wrap items-center gap-2">
          <ExportButtons collectionName="pengajuan_surat" documents={filtered} csvRows={csvRows} />
          <button
            onClick={() => setShowModal(true)}
            className="bg-desa-blue hover:bg-blue-800 text-white px-4 py-2 rounded-card text-sm font-semibold"
          >
            + Input Surat Walk-In (Loket)
          </button>
        </div>
      </div>

      {showModal && (
        <form onSubmit={handleCreate} className="p-4 bg-desa-blueLight rounded-card border border-blue-200 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-desa-dark">Tambah Pengajuan Surat (Loket Desa)</h3>
            <button type="button" onClick={() => setShowModal(false)} className="text-xs font-bold text-red-600">
              Tutup ✕
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              value={pemohonNama}
              onChange={(e) => setPemohonNama(e.target.value)}
              placeholder="Nama Pemohon"
              className="p-2.5 border rounded-lg text-sm bg-white"
              required
            />
            <input
              value={pemohonNik}
              maxLength={16}
              onChange={(e) => setPemohonNik(e.target.value)}
              placeholder="NIK (16 Digit)"
              className="p-2.5 border rounded-lg text-sm bg-white font-mono"
              required
            />
            <select
              value={selectedKode}
              onChange={(e) => setSelectedKode(e.target.value)}
              className="p-2.5 border rounded-lg text-sm bg-white"
            >
              {categories.map((cat) => (
                <optgroup key={cat} label={`— ${cat} —`}>
                  {DAFTAR_JENIS_SURAT_DESA.filter((item) => item.kategori === cat).map((item) => (
                    <option key={item.kode} value={item.kode}>
                      [{item.kode}] {item.nama}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <input
              value={keperluan}
              onChange={(e) => setKeperluan(e.target.value)}
              placeholder="Keperluan surat..."
              className="p-2.5 border rounded-lg text-sm bg-white"
              required
            />
          </div>
          <button type="submit" className="bg-desa-orange text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Simpan ke Antrean
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-desa-blueLight text-desa-dark">
              <th className="p-3">Tiket & Tanggal</th>
              <th className="p-3">Pemohon</th>
              <th className="p-3">Jenis, Syarat & Detail</th>
              <th className="p-3">Ubah Tahap</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((s) => (
              <tr key={s._id} className="hover:bg-slate-50 align-top">
                <td className="p-3">
                  <p className="font-bold">{s.nomorTiket}</p>
                  <p className="text-xs text-slate-500">{s.tanggal}</p>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{s._id}</p>
                </td>
                <td className="p-3">
                  <p className="font-semibold">{s.pemohon.nama}</p>
                  <p className="text-xs font-mono text-slate-500">{s.pemohon.nik}</p>
                </td>
                <td className="p-3 space-y-1.5">
                  <p className="font-semibold text-desa-blue">
                    [{s.kodeSurat}] {s.jenisSurat}
                  </p>
                  <p className="text-xs text-slate-600">Keperluan: {s.keperluan}</p>
                  {Object.keys(s.dataTambahan).length > 0 && (
                    <div className="text-[11px] bg-slate-100 rounded p-2 space-y-0.5">
                      {Object.entries(s.dataTambahan).map(([k, v]) => (
                        <p key={k}>
                          <span className="font-semibold text-slate-700">{k}:</span> {v}
                        </p>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {s.dokumenSyarat.map((dok) => (
                      <span
                        key={dok.namaSyarat}
                        className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded"
                        title={dok.namaFile}
                      >
                        ✓ {dok.namaSyarat}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-3">
                  <select
                    value={s.tahap}
                    onChange={(e) => updateTahapSurat(s._id, Number(e.target.value) as 1 | 2 | 3 | 4, actorLabel)}
                    className="p-2 border rounded-lg text-xs font-semibold bg-white"
                  >
                    <option value={1}>{labelTahap[1]}</option>
                    <option value={2}>{labelTahap[2]}</option>
                    <option value={3}>{labelTahap[3]}</option>
                    <option value={4} disabled={!canApproveFinal && s.tahap < 4}>
                      {labelTahap[4]} {!canApproveFinal ? "(Otoritas Kades)" : ""}
                    </option>
                  </select>
                </td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  {canApproveFinal && s.tahap === 3 && (
                    <button
                      onClick={() => updateTahapSurat(s._id, 4, actorLabel)}
                      className="bg-emerald-600 text-white px-2.5 py-1 rounded text-xs font-semibold"
                    >
                      ✓ ACC Kades
                    </button>
                  )}
                  <button
                    onClick={() => hapusSurat(s._id)}
                    className="text-red-600 hover:underline text-xs font-semibold"
                  >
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
