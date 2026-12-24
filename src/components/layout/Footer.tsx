import React from "react";
import { Link, useLocation } from "react-router-dom";
import { DesaLogo } from "../brand/DesaLogo";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const { session } = useAuth();
  const { desaSettings } = useDesaData();
  const isPortalWarga = pathname.startsWith("/portal") && session?.role === "warga" && Boolean(session.warga);

  if (isPortalWarga) {
    return (
      <footer className="bg-white border-t border-slate-200 text-slate-500 py-5 px-4 sm:px-6 mt-12">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} Pemerintah {desaSettings.namaDesa}</p>
          <p>Layanan Mandiri Portal Warga</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-desa-dark text-slate-300 pt-11 pb-7 px-4 sm:px-6 border-t-4 border-desa-orange">
      <div className="max-w-[1104px] mx-auto space-y-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3 lg:col-span-1">
            <DesaLogo variant="light" />
            <p className="text-sm text-slate-300 leading-relaxed pt-1">
              {desaSettings.alamatKantor}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {desaSettings.deskripsiKantor}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-semibold text-sm text-white">Pemerintahan</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/profil" className="hover:text-white transition">Profil & Lembaga Desa</Link></li>
              <li><Link to="/data" className="hover:text-white transition">Data Demografi & APBDes</Link></li>
              <li><Link to="/layanan?tab=regulasi" className="hover:text-white transition">Produk Hukum (JDIH)</Link></li>
              <li><Link to="/berita" className="hover:text-white transition">Berita & Dokumentasi</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-semibold text-sm text-white">Layanan Publik</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/login" className="hover:text-white transition">Portal Layanan Warga</Link></li>
              <li><Link to="/layanan" className="hover:text-white transition">Panduan Syarat Surat</Link></li>
              <li><Link to="/potensi" className="hover:text-white transition">Potensi & Lapak UMKM</Link></li>
              <li><Link to="/admin" className="hover:text-white transition">Portal Perangkat Desa</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-semibold text-sm text-white">Kontak & Jam Layanan</h3>
            <div className="text-sm text-slate-300 space-y-1.5">
              <p>{desaSettings.jamPelayanan}</p>
              <p>Jumat: <span className="text-slate-200">{desaSettings.jamJumat}</span></p>
              <p>Hotline: <span className="text-white font-medium">{desaSettings.noHotlineDisplay}</span></p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/25 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <p>© {new Date().getFullYear()} Pemerintah {desaSettings.namaDesa}.</p>
          <p className="text-slate-300">{desaSettings.kecamatan} • {desaSettings.kabupaten}</p>
        </div>
      </div>
    </footer>
  );
};
