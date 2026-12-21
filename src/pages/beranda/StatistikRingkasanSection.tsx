import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const StatistikRingkasanSection: React.FC = () => {
  const { wargaList, anggaranList, desaSettings } = useDesaData();
  const totalPenduduk = desaSettings.jumlahPendudukDasar + Math.max(0, wargaList.length - 3);
  const pagu = anggaranList[0];
  const stats = [
    ["Penduduk", totalPenduduk.toLocaleString("id-ID")],
    ["Kepala keluarga", desaSettings.jumlahKkDasar.toLocaleString("id-ID")],
    ["Skor SDGs", desaSettings.skorSdgs.toLocaleString("id-ID", { minimumFractionDigits: 1 })],
    [`IDM · ${desaSettings.statusIdm}`, desaSettings.skorIdm.toLocaleString("id-ID", { minimumFractionDigits: 4 })],
    [`Pagu APBDes ${pagu?.tahun ?? ""}`, pagu?.nominal ?? "Belum tersedia"],
  ];

  return (
    <section className="border-b border-slate-200 bg-white" aria-label="Data pokok desa">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap lg:flex-nowrap items-center gap-y-4">
        <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.4fr] gap-y-4 w-full">
          {stats.map(([label, value]) => (
            <div key={label} className="last:col-span-2 lg:last:col-span-1 even:border-l even:pl-4 sm:[&:nth-child(3)]:border-l sm:[&:nth-child(3)]:pl-4 lg:pl-5 lg:border-l first:pl-0 first:border-0 border-slate-200">
              <dt className="text-sm text-slate-600">{label}</dt>
              <dd className="mt-1 text-xl sm:text-2xl font-bold text-desa-blueDeep">{value}</dd>
            </div>
          ))}
        </dl>
        <Link to="/data" className="flex items-center gap-2 shrink-0 text-desa-blue text-sm font-semibold hover:underline">
          Lihat data <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};
