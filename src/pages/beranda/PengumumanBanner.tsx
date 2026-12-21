import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const PengumumanBanner: React.FC = () => {
  const { pengumumanText, pengumumanList } = useDesaData();

  const headline = pengumumanList.find(item => item.aktif)?.judul;
  if (!pengumumanText && !headline) return null;

  return (
    <div className="bg-desa-blueLight border-b border-desa-blueSky py-2.5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-desa-blueDeep shrink-0">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
              <path d="M3 9h5l10-5v16L8 15H3zM8 9v6m-3 0 2 6h3l-2-6m13-6v6"/>
            </svg>
            <span className="hidden sm:inline">Pengumuman</span>
          </span>
          <p className="text-desa-dark text-xs sm:text-sm font-medium">
            {headline || pengumumanText}
          </p>
        </div>
        <a href="#highlight-desa" className="text-desa-blue font-semibold hover:underline text-xs shrink-0">
          Lihat<span className="max-sm:sr-only"> pengumuman</span> ↓
        </a>
      </div>
    </div>
  );
};
