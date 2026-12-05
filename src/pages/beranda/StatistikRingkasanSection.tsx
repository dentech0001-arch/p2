import React from "react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";
import { AnimatedNumber } from "../../components/ui/AnimatedNumber";

export const StatistikRingkasanSection: React.FC = () => {
  const { wargaList, anggaranList, desaSettings } = useDesaData();

  const totalPenduduk = desaSettings.jumlahPendudukDasar + Math.max(0, wargaList.length - 3);
  const apbdesItem = anggaranList[0];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
      <div className="flex flex-wrap justify-between items-end gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-desa-orange">Transparansi & Data</p>
          <h2 className="font-heading text-2xl font-bold text-desa-dark">Ringkasan Statistik Desa</h2>
        </div>
        <Link to="/data" className="text-desa-blue font-semibold text-sm hover:underline">
          Lihat semua grafik & tabel →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-card border border-slate-200 border-t-4 border-t-desa-blue shadow-xs flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Total Penduduk</p>
          <p className="text-2xl font-extrabold text-desa-dark mt-1.5">
            <AnimatedNumber value={totalPenduduk} />
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Jiwa tercatat</p>
        </div>

        <div className="bg-white p-5 rounded-card border border-slate-200 border-t-4 border-t-desa-orange shadow-xs flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Kepala Keluarga</p>
          <p className="text-2xl font-extrabold text-desa-dark mt-1.5">
            <AnimatedNumber value={desaSettings.jumlahKkDasar} />
          </p>
          <p className="text-[11px] text-slate-400 mt-1">KK aktif</p>
        </div>

        <div className="bg-white p-5 rounded-card border border-slate-200 border-t-4 border-t-emerald-600 shadow-xs flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Pagu APBDes</p>
          <p className="text-base xl:text-lg font-extrabold text-desa-dark mt-1.5 leading-snug">
            {apbdesItem ? apbdesItem.nominal : "Rp 1.850.000.000"}
          </p>
          <p className="text-[11px] text-emerald-700 font-medium mt-1">Tahun Anggaran 2026</p>
        </div>

        <div className="bg-white p-5 rounded-card border border-slate-200 border-t-4 border-t-sky-600 shadow-xs flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Skor SDGs Desa</p>
          <p className="text-2xl font-extrabold text-desa-dark mt-1.5">
            <AnimatedNumber value={desaSettings.skorSdgs} decimals={1} />
            <span className="text-xs font-semibold text-slate-400"> / 100</span>
          </p>
          <p className="text-[11px] text-slate-400 mt-1">18 Indikator Desa</p>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-slate-900 text-white p-5 rounded-card border border-slate-800 shadow-xs flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-300">Indeks Desa Membangun</p>
          <p className="text-2xl font-extrabold text-amber-300 mt-1.5">
            <AnimatedNumber value={desaSettings.skorIdm} decimals={4} />
          </p>
          <span className="inline-block w-fit text-[11px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded mt-1">
            Status: {desaSettings.statusIdm}
          </span>
        </div>
      </div>
    </section>
  );
};
