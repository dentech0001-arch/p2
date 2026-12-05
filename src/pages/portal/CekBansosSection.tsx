import React from "react";
import { useAuth } from "../../context/AuthContext";

export const CekBansosSection: React.FC = () => {
  const { session } = useAuth();
  const statusBansos = session?.warga?.statusBansos || "BLT Dana Desa & Bantuan Pangan Beras";

  return (
    <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-4">
      <h2 className="font-heading text-[28px] font-bold text-desa-dark">Cek Status Bantuan</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-desa-blueLight rounded-lg">
          <p className="text-xs font-bold text-desa-blue uppercase">Jenis Bansos yang Diterima</p>
          <p className="text-lg font-bold text-desa-dark mt-1">{statusBansos}</p>
        </div>
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <p className="text-xs font-bold text-emerald-700 uppercase">Riwayat Penerimaan Bansos</p>
          <p className="text-sm text-emerald-900 mt-1">Tahap I, II, dan III Tahun 2026 — Tersalurkan</p>
        </div>
      </div>
    </div>
  );
};
