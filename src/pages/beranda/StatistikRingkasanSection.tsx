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
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-desa-dark">
            Data Pokok Desa
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Ikhtisar kependudukan, anggaran, dan indeks pembangunan desa tahun berjalan.
          </p>
        </div>
        <Link to="/data" className="text-desa-blue font-semibold text-xs sm:text-sm hover:underline">
          Selengkapnya di Data & APBDes →
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Jumlah Penduduk</p>
          <p className="text-2xl font-bold text-desa-dark mt-1.5">
            <AnimatedNumber value={totalPenduduk} />
          </p>
          <p className="text-caption text-slate-500 mt-1">Jiwa tercatat</p>
        </div>

        <div className="p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Kepala Keluarga</p>
          <p className="text-2xl font-bold text-desa-dark mt-1.5">
            <AnimatedNumber value={desaSettings.jumlahKkDasar} />
          </p>
          <p className="text-caption text-slate-500 mt-1">Kartu Keluarga aktif</p>
        </div>

        <div className="p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Pagu APBDes 2026</p>
          <p className="text-base xl:text-lg font-bold text-desa-dark mt-1.5 leading-snug">
            {apbdesItem ? apbdesItem.nominal : "Rp 1.850.000.000"}
          </p>
          <p className="text-caption text-slate-500 mt-1">Anggaran berjalan</p>
        </div>

        <div className="p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-slate-500">Skor SDGs Desa</p>
          <p className="text-2xl font-bold text-desa-dark mt-1.5">
            <AnimatedNumber value={desaSettings.skorSdgs} decimals={1} />
            <span className="text-xs font-medium text-slate-500"> / 100</span>
          </p>
          <p className="text-caption text-slate-500 mt-1">18 indikator desa</p>
        </div>

        <div className="col-span-2 lg:col-span-1 p-5 flex flex-col justify-between bg-slate-50">
          <p className="text-xs font-medium text-slate-500">Skor IDM</p>
          <p className="text-2xl font-bold text-desa-blue mt-1.5">
            <AnimatedNumber value={desaSettings.skorIdm} decimals={4} />
          </p>
          <p className="text-caption font-semibold text-desa-blueDeep mt-1">
            Status: {desaSettings.statusIdm}
          </p>
        </div>
      </div>
    </section>
  );
};
