import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const PengumumanBanner: React.FC = () => {
  const { pengumumanText } = useDesaData();

  return (
    <div className="bg-desa-orangeSoft border-b border-orange-200/80 py-2.5 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-caption font-bold uppercase tracking-wide text-desa-dark bg-desa-orangeAccent px-2 py-0.5 rounded shrink-0">
            Pengumuman
          </span>
          <p className="text-desa-dark font-medium text-xs sm:text-sm truncate">
            {pengumumanText}
          </p>
        </div>
        <a href="#highlight-desa" className="text-desa-blue font-semibold hover:underline text-xs shrink-0">
          Lihat pengumuman ↓
        </a>
      </div>
    </div>
  );
};
