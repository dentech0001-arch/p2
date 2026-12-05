import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const PengumumanBanner: React.FC = () => {
  const { pengumumanText } = useDesaData();

  return (
    <div className="bg-desa-orangeSoft border-b border-orange-200/80 py-2.5 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-white bg-desa-orange px-2.5 py-0.5 rounded shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Info Desa
          </span>
          <p className="text-desa-dark font-medium text-xs sm:text-sm truncate">
            {pengumumanText}
          </p>
        </div>
        <a href="#highlight-desa" className="text-desa-orange font-semibold hover:underline text-xs shrink-0">
          Lihat pengumuman ↓
        </a>
      </div>
    </div>
  );
};
