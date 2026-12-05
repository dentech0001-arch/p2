import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DesaLogo } from "../brand/DesaLogo";
import { useDesaData } from "../../context/DesaDataContext";

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { session, logout } = useAuth();
  const { desaSettings } = useDesaData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isPortalWarga = pathname.startsWith("/portal") && session?.role === "warga" && Boolean(session.warga);

  const navItems = [
    { path: "/", label: "Beranda" },
    { path: "/profil", label: "Profil Desa" },
    { path: "/data", label: "Data & APBDes" },
    { path: "/layanan", label: "Layanan" },
    { path: "/berita", label: "Berita" },
    { path: "/potensi", label: "Potensi & UMKM" },
  ];

  const isNavActive = (path: string) => {
    if (path === "/") return pathname === "/";
    if (path === "/profil") return pathname.startsWith("/profil") || pathname.startsWith("/lembaga");
    return pathname.startsWith(path);
  };

  const handleLogoutWarga = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-xs">
      {/* Bar Info Layanan Atas (disembunyikan pada Portal Warga saat login) */}
      {!isPortalWarga && (
        <div className="bg-slate-900 text-slate-300 text-[11px] hidden sm:block">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="truncate">{desaSettings.tagline}</span>
              <span className="text-slate-600 hidden md:inline">|</span>
              <span className="hidden md:inline whitespace-nowrap">{desaSettings.jamPelayanan}</span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="whitespace-nowrap">Hotline: {desaSettings.noHotlineDisplay}</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigasi Utama */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {isPortalWarga ? (
          <div className="min-w-0 flex-1">
            <DesaLogo variant="dark" size="sm" />
          </div>
        ) : (
          <Link
            to="/"
            aria-label={`Beranda ${desaSettings.namaDesa}`}
            className="min-w-0 flex-1 lg:flex-initial lg:max-w-[230px] xl:max-w-none"
          >
            <DesaLogo variant="dark" size="sm" />
          </Link>
        )}

        {!isPortalWarga && (
          <nav className="hidden lg:flex items-center gap-1 text-[13px] xl:text-sm font-medium shrink-0">
            {navItems.map((item) => {
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    active
                      ? "text-desa-blue bg-desa-blueLight font-semibold"
                      : "text-slate-600 hover:text-desa-dark hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {isPortalWarga ? (
            <button
              type="button"
              onClick={handleLogoutWarga}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap transition shadow-xs"
            >
              Keluar (Logout)
            </button>
          ) : (
            <>
              {session?.role === "warga" && session.warga ? (
                <Link
                  to="/portal"
                  className="bg-desa-blue hover:bg-desa-blueDeep text-white font-semibold px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap transition shadow-xs"
                >
                  Portal ({session.warga.nama.split(" ")[0]})
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap transition shadow-xs"
                >
                  Login Warga
                </Link>
              )}

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden px-2.5 py-2 rounded-lg border border-slate-200 text-desa-dark text-xs font-semibold hover:bg-slate-50 whitespace-nowrap"
                aria-label="Menu"
              >
                {mobileOpen ? "Tutup" : "Menu"}
              </button>
            </>
          )}
        </div>
      </div>

      {!isPortalWarga && mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 px-3 rounded-lg text-sm ${
                isNavActive(item.path)
                  ? "bg-desa-blueLight text-desa-blue font-semibold"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
