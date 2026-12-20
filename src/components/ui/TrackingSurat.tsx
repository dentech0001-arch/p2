import React from "react";
import { TAHAP_LABELS, TAHAP_NORMAL } from "../../config/surat";
import type { PengajuanSurat } from "../../types/desa";
import { NomorTiket } from "./NomorTiket";

interface TrackingProps {
  surat: PengajuanSurat;
  receiptRef?: React.Ref<HTMLDivElement>;
}

export const TrackingSurat: React.FC<TrackingProps> = ({ surat, receiptRef }) => {
  const { tahap, riwayatTahap } = surat;
  const latest = riwayatTahap[riwayatTahap.length - 1];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-card border border-slate-200 space-y-4">
      {receiptRef ? (
        <div
          ref={receiptRef}
          tabIndex={-1}
          role="status"
          className="-mx-4 -mt-4 sm:-mx-6 sm:-mt-6 rounded-t-card bg-desa-blueLight border-t-4 border-desa-orangeAccent p-4 sm:p-6 space-y-2 focus:outline-none"
        >
          <h2 className="font-heading text-xl font-bold text-desa-blueDeep">Pengajuan berhasil dikirim!</h2>
          <p className="text-sm text-slate-700">Simpan nomor tiket ini untuk melacak pengajuan Anda.</p>
          <NomorTiket nomor={surat.nomorTiket} />
        </div>
      ) : (
        <NomorTiket nomor={surat.nomorTiket} />
      )}
      <div>
        <h3 className="font-heading text-lg font-bold text-desa-dark">{surat.jenisSurat}</h3>
        <p className="text-sm text-slate-600 mt-1">{surat.tanggal} • {surat.keperluan}</p>
      </div>
      {typeof tahap === "string" ? (
        <div className={`rounded-lg p-4 border ${
          tahap === "ditolak" ? "bg-red-50 border-red-200 text-red-900" : "bg-desa-orangeSoft border-orange-200 text-orange-950"
        }`}>
          <h4 className="font-bold">{TAHAP_LABELS[tahap]}</h4>
          <p className="text-sm mt-2 whitespace-pre-wrap"><strong>Alasan petugas:</strong> {latest.alasan}</p>
          <p className="text-xs mt-2">{latest.oleh} • {new Date(latest.waktu).toLocaleDateString("id-ID")}</p>
        </div>
      ) : (
        <ol className="space-y-2">
          {TAHAP_NORMAL.map((step) => (
            <li
              key={step}
              aria-current={step === tahap ? "step" : undefined}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                step === tahap ? "bg-desa-blueLight text-desa-blueDeep font-bold" : "text-slate-600"
              }`}
            >
              <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center font-bold ${
                step <= tahap ? "bg-desa-blue text-white" : "bg-slate-100"
              }`}>
                {step < tahap || tahap === 4 ? "✓" : step}
              </span>
              {TAHAP_LABELS[step]}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
