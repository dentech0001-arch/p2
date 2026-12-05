import React from "react";
import { useAuth } from "../../context/AuthContext";

export const BiodataKkSection: React.FC = () => {
  const { session } = useAuth();
  const warga = session?.warga;
  if (!warga) return null;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-2">
          <h2 className="font-heading text-[28px] font-bold text-desa-dark">Profil Biodata Warga</h2>
          <p><strong>Nama Lengkap:</strong> {warga.nama}</p>
          <p><strong>NIK:</strong> {warga.nik}</p>
          <p><strong>Alamat:</strong> {warga.alamat}, {warga.rtRw}</p>
          <p><strong>Wilayah:</strong> {warga.dusun}</p>
          <p><strong>No. HP:</strong> {warga.noHp}</p>
        </div>

        <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="font-heading text-[28px] font-bold text-desa-dark">Kartu Keluarga Digital</h2>
            <p className="text-sm text-slate-600">
              Nomor KK: <strong className="text-desa-dark">{warga.noKk}</strong> ({warga.anggotaKeluarga.length} Anggota Keluarga)
            </p>
          </div>
          <button
            onClick={() => alert(`Mengunduh Salinan KK Digital No. ${warga.noKk} (PDF)`)}
            className="w-fit bg-desa-blue hover:bg-blue-800 text-white px-4 py-2.5 rounded-card text-sm font-semibold transition"
          >
            Unduh Salinan KK Digital (PDF)
          </button>
        </div>
      </div>

      <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3 overflow-x-auto">
        <h3 className="font-heading text-xl font-bold text-desa-dark">Daftar Anggota Keluarga</h3>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-desa-blueLight text-desa-dark">
              <th className="p-3 rounded-tl-lg">Nama Lengkap</th>
              <th className="p-3">NIK</th>
              <th className="p-3">Status Hubungan</th>
              <th className="p-3 rounded-tr-lg">Pekerjaan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {warga.anggotaKeluarga.map((ang) => (
              <tr key={ang.nik}>
                <td className="p-3 font-semibold">{ang.nama}</td>
                <td className="p-3 font-mono">{ang.nik}</td>
                <td className="p-3">{ang.hubungan}</td>
                <td className="p-3">{ang.pekerjaan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
