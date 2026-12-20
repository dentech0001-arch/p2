import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const FloatingWA: React.FC = () => {
  const { desaSettings } = useDesaData();
  const pesan = encodeURIComponent(
    `Halo Admin ${desaSettings.namaDesa}, saya butuh bantuan informasi layanan.`
  );

  return (
    <a
      href={`https://wa.me/${desaSettings.noWa}?text=${pesan}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 bg-desa-blue hover:bg-desa-blueDeep border border-desa-blueDeep text-white px-3.5 py-2.5 rounded-lg shadow-md flex items-center gap-2 text-xs font-semibold transition"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0 text-amber-300" aria-hidden="true">
        <path
          d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Kontak WA Desa</span>
    </a>
  );
};
