import React, { useState } from "react";
import { useDesaData } from "../../../context/DesaDataContext";
import { ExportButtons } from "../../../components/ui/ExportButtons";

const PROGRAM_BANSOS = [
  "Tidak Terdaftar (Mandiri)",
  "BLT Dana Desa & Bantuan Pangan Beras",
  "Program Keluarga Harapan (PKH)",
  "Bantuan Pangan Non Tunai (BPNT)",
];

export const CrudBansosView: React.FC = () => {
  const { wargaList, editWarga } = useDesaData();
  const [search, setSearch] = useState("");
  const [filterProgram, setFilterProgram] = useState("Semua");

  const filtered = wargaList.filter((w) => {
    const matchSearch =
      w.nama.toLowerCase().includes(search.toLowerCase()) ||
      w.nik.includes(search) ||
      w.dusun.toLowerCase().includes(search.toLowerCase());
    const matchProgram = filterProgram === "Semua" || w.statusBansos === filterProgram;
    return matchSearch && matchProgram;
  });

  const penerimaCount = wargaList.filter((w) => w.statusBansos !== "Tidak Terdaftar (Mandiri)").length;

  const bansosDocs = filtered.map((w) => ({
    _id: w._id,
    nik: w.nik,
    nama: w.nama,
    dusun: w.dusun,
    rtRw: w.rtRw,
    statusBansos: w.statusBansos,
    updatedAt: w.updatedAt,
  }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Total KK Terdata</p>
          <p className="text-xl font-bold text-desa-dark mt-0.5">{wargaList.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Penerima Bansos</p>
          <p className="text-xl font-bold text-emerald-700 mt-0.5">{penerimaCount}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Non-Penerima (Mandiri)</p>
          <p className="text-xl font-bold text-slate-700 mt-0.5">{wargaList.length - penerimaCount}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500">Program Aktif</p>
          <p className="text-xl font-bold text-desa-blue mt-0.5">{PROGRAM_BANSOS.length - 1}</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-lg border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, NIK, atau dusun..."
              className="px-3 py-2 border border-slate-300 rounded-md text-sm w-full sm:w-64"
            />
            <select
              value={filterProgram}
              onChange={(e) => setFilterProgram(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white"
            >
              <option value="Semua">Semua Status</option>
              {PROGRAM_BANSOS.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              ))}
            </select>
          </div>
          <ExportButtons collectionName="bansos_warga" documents={bansosDocs} csvRows={bansosDocs} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-700 border-y border-slate-200 text-xs uppercase">
                <th className="p-3">Nama & NIK</th>
                <th className="p-3">Wilayah</th>
                <th className="p-3">Status Bantuan Saat Ini</th>
                <th className="p-3">Ubah Program Bantuan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((w) => {
                const isMandiri = w.statusBansos === "Tidak Terdaftar (Mandiri)";
                return (
                  <tr key={w._id} className="hover:bg-slate-50">
                    <td className="p-3">
                      <p className="font-semibold text-desa-dark">{w.nama}</p>
                      <p className="text-xs font-mono text-slate-500">{w.nik}</p>
                    </td>
                    <td className="p-3 text-xs text-slate-600">
                      <p>{w.dusun}</p>
                      <p>{w.rtRw}</p>
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${
                          isMandiri
                            ? "bg-slate-50 text-slate-600 border-slate-200"
                            : "bg-emerald-50 text-emerald-800 border-emerald-200"
                        }`}
                      >
                        {w.statusBansos}
                      </span>
                    </td>
                    <td className="p-3">
                      <select
                        value={w.statusBansos}
                        onChange={(e) => editWarga(w.nik, { statusBansos: e.target.value })}
                        className="p-2 border border-slate-300 rounded-md text-xs bg-white w-full max-w-xs"
                      >
                        {PROGRAM_BANSOS.map((prog) => (
                          <option key={prog} value={prog}>
                            {prog}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
