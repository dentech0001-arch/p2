import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const WhatsAppLink: React.FC = () => {
  const { desaSettings } = useDesaData();
  const pesan = encodeURIComponent(
    `Halo Admin ${desaSettings.namaDesa}, saya butuh bantuan informasi layanan.`
  );

  return (
    <a
      href={`https://wa.me/${desaSettings.noWa}?text=${pesan}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Hubungi desa lewat WhatsApp"
      title="WhatsApp Desa"
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/30 hover:bg-white/15 focus-visible:outline-white"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
        <path d="M21.5 11.8a9.4 9.4 0 0 1-14 8.2L2 21.5l1.5-5.3A9.4 9.4 0 1 1 21.5 11.8Z" />
        <path fill="currentColor" stroke="none" d="M8 6.9c.4-.3 1.4-.4 1.6.1l1.1 2.5c.2.5-.5 1.1-1 1.6.8 1.5 1.9 2.5 3.6 3.2l1.2-1.4c.3-.3.5-.2.9 0l2.1 1c.6.3.1 1.9-.4 2.4-1.1 1.1-2.6 1-4 .4-2.9-1.1-5.8-4-6.2-6.6C6.7 8.9 7.2 7.6 8 6.9Z" />
      </svg>
    </a>
  );
};
