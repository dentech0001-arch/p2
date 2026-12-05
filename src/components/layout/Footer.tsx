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
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-7 px-4 sm:px-6 mt-16 border-t-4 border-desa-orange">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3 lg:col-span-1">
            <DesaLogo variant="light" />
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              {desaSettings.alamatKantor}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {desaSettings.deskripsiKantor}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-bold text-sm text-white">Pemerintahan</h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><Link to="/profil" className="hover:text-white transition">Profil & Sejarah Desa</Link></li>
              <li><Link to="/data" className="hover:text-white transition">Data Demografi & APBDes</Link></li>
              <li><Link to="/layanan" className="hover:text-white transition">Produk Hukum (JDIH)</Link></li>
              <li><Link to="/berita" className="hover:text-white transition">Berita & Pengumuman</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-bold text-sm text-white">Layanan Warga</h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><Link to="/login" className="hover:text-white transition">Pengajuan Surat Online</Link></li>
              <li><Link to="/layanan" className="hover:text-white transition">Cek Syarat Administrasi</Link></li>
              <li><Link to="/potensi" className="hover:text-white transition">Lapak UMKM Desa</Link></li>
              <li><Link to="/admin" className="hover:text-white transition">Portal Perangkat Desa</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading font-bold text-sm text-white">Jam Pelayanan</h3>
            <div className="text-xs text-slate-400 space-y-1.5">
              <p>{desaSettings.jamPelayanan}</p>
              <p>Jumat: <span className="text-slate-200 font-medium">{desaSettings.jamJumat}</span></p>
              <p>Hotline WA: <span className="text-amber-300 font-medium">{desaSettings.noHotlineDisplay}</span></p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Pemerintah {desaSettings.namaDesa}. Seluruh hak cipta dilindungi.</p>
          <p className="text-slate-500">{desaSettings.kecamatan} • {desaSettings.kabupaten}</p>
        </div>
      </div>
    </footer>
  );
};
