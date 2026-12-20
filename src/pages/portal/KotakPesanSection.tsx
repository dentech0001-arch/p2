import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { statusClass, TAHAP_LABELS } from "../../config/surat";

export const KotakPesanSection: React.FC = () => {
  const { session } = useAuth();
  const { suratList } = useDesaData();

  const wargaNik = session?.warga?.nik;
  const suratWarga = suratList.filter((s) => s.pemohon.nik === wargaNik);

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 space-y-4">
      <h2 className="font-heading text-xl font-bold text-desa-dark">Notifikasi Layanan Surat</h2>

      {suratWarga.length === 0 ? (
        <p className="text-sm text-slate-500">Belum ada riwayat notifikasi pengajuan surat.</p>
      ) : (
        <div className="divide-y divide-slate-200">
          {suratWarga.map((s) => {
            const latest = s.riwayatTahap[s.riwayatTahap.length - 1];
            return (
              <div key={s._id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-desa-dark">
                    {s.jenisSurat} ({s.nomorTiket})
                  </p>
                  <span className={`text-xs font-semibold border px-2 py-0.5 rounded ${statusClass(s.tahap)}`}>
                    {typeof s.tahap === "number" ? `Tahap ${s.tahap} / 4` : TAHAP_LABELS[s.tahap]}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Status terkini: <strong>{latest?.label}</strong> oleh {latest?.oleh} ({new Date(latest.waktu).toLocaleDateString("id-ID")}).
                </p>
                {latest?.alasan && (
                  <p className="text-sm whitespace-pre-wrap [overflow-wrap:anywhere]">
                    <strong>Alasan petugas:</strong> {latest.alasan}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
