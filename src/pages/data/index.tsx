import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatistikKependudukan } from "./StatistikKependudukan";
import { TransparansiAnggaran } from "./TransparansiAnggaran";
import { StatusSdgsIdm } from "./StatusSdgsIdm";

export const DataTransparansiPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <PageHeader
        badge="Keterbukaan Informasi Publik"
        title="Data & Transparansi Desa"
        subtitle="Data demografi penduduk, realisasi anggaran APBDes, serta capaian SDGs dan IDM."
      />
      <StatistikKependudukan />
      <TransparansiAnggaran />
      <StatusSdgsIdm />
    </div>
  );
};
