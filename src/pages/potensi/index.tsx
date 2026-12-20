import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { LapakUmkmGrid } from "./LapakUmkmGrid";
import { useDesaData } from "../../context/DesaDataContext";

export const PotensiLapakPage: React.FC = () => {
  const { umkmList, desaSettings } = useDesaData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <PageHeader
        badge="Ekonomi Desa & BUMDes"
        title="Potensi Ekonomi & Lapak UMKM"
        subtitle={`Produk unggulan warga dan unit usaha produktif ${desaSettings.namaDesa}.`}
      />

      <section className="bg-white rounded-lg border border-slate-200 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold uppercase text-slate-500">Pertanian & Perkebunan</p>
          <p className="text-sm font-bold text-desa-dark">Padi Organik, Kopi & Madu Hutan</p>
          <p className="text-xs text-slate-500">Dikelola kelompok tani di {desaSettings.jumlahDusun} wilayah desa.</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold uppercase text-slate-500">UMKM & Kerajinan</p>
          <p className="text-sm font-bold text-desa-dark">{umkmList.length} Produk Aktif di Lapak</p>
          <p className="text-xs text-slate-500">Terhubung langsung ke kontak WhatsApp pelaku usaha warga.</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-semibold uppercase text-slate-500">BUMDes & KOPDes</p>
          <p className="text-sm font-bold text-desa-dark">Pemasaran & Permodalan Mikro</p>
          <p className="text-xs text-slate-500">Pendampingan kemasan, pemasaran, dan distribusi produk.</p>
        </div>
      </section>

      <LapakUmkmGrid />
    </div>
  );
};
