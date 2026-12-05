import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { LapakUmkmGrid } from "./LapakUmkmGrid";
import { useDesaData } from "../../context/DesaDataContext";

export const PotensiLapakPage: React.FC = () => {
  const { umkmList, desaSettings } = useDesaData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <PageHeader
        badge="Ekonomi Kerakyatan & BUMDes"
        title="Potensi Ekonomi & Lapak UMKM"
        subtitle={`Etalase pemasaran produk unggulan warga dan unit usaha produktif ${desaSettings.namaDesa}.`}
      />

      {/* Ringkasan Sektor Potensi Ekonomi */}
      <section className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-card border border-slate-200 border-l-4 border-l-desa-blue space-y-1">
          <p className="text-xs font-bold uppercase text-desa-blue">Pertanian & Perkebunan</p>
          <p className="text-sm font-bold text-desa-dark">Padi Organik, Kopi & Madu Hutan</p>
          <p className="text-xs text-slate-500">Dikelola kelompok tani di {desaSettings.jumlahDusun} wilayah desa.</p>
        </div>
        <div className="bg-white p-5 rounded-card border border-slate-200 border-l-4 border-l-desa-orange space-y-1">
          <p className="text-xs font-bold uppercase text-desa-orange">UMKM & Kerajinan</p>
          <p className="text-sm font-bold text-desa-dark">{umkmList.length} Produk Aktif di Lapak</p>
          <p className="text-xs text-slate-500">Terhubung langsung ke WhatsApp pelaku usaha warga.</p>
        </div>
        <div className="bg-white p-5 rounded-card border border-slate-200 border-l-4 border-l-emerald-600 space-y-1">
          <p className="text-xs font-bold uppercase text-emerald-700">Dukungan BUMDes & KOPDes</p>
          <p className="text-sm font-bold text-desa-dark">Pemasaran & Permodalan Mikro</p>
          <p className="text-xs text-slate-500">Pendampingan kemasan, foto produk, dan distribusi.</p>
        </div>
      </section>

      <LapakUmkmGrid />
    </div>
  );
};
