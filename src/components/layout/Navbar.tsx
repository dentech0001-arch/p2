import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { WhatsAppLink } from "./WhatsAppLink";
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
    <header className="sticky top-0 z-40 bg-desa-blue text-white border-b border-desa-blueDeep shadow-sm">
      {!isPortalWarga && (
        <div className="bg-desa-blueDeep text-slate-200 text-caption hidden sm:block">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="truncate">{desaSettings.tagline}</span>
              <span className="text-slate-500 hidden md:inline">|</span>
              <span className="hidden md:inline whitespace-nowrap">{desaSettings.jamPelayanan}</span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="whitespace-nowrap text-orange-200 font-medium">
                Hotline: {desaSettings.noHotlineDisplay}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3 sm:px-6 min-h-16 flex items-center justify-between gap-2 sm:gap-3">
        {isPortalWarga ? (
          <div className="min-w-0 flex-1 py-2">
            <DesaLogo variant="light" size="sm" />
          </div>
        ) : (
          <Link
            to="/"
            aria-label={`Beranda ${desaSettings.namaDesa}`}
            className="min-w-0 flex-1 py-2 lg:flex-initial"
          >
            <DesaLogo variant="light" size="sm" />
          </Link>
        )}

        {!isPortalWarga && (
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] xl:text-sm font-medium shrink-0 self-stretch">
            {navItems.map((item) => {
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`h-full inline-flex items-center border-b-2 whitespace-nowrap transition-colors ${
                    active
                      ? "border-desa-orangeAccent text-white font-semibold"
                      : "border-transparent text-blue-50 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <WhatsAppLink />
          {isPortalWarga ? (
            <button
              type="button"
              onClick={handleLogoutWarga}
              className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm whitespace-nowrap transition"
            >
              Keluar
            </button>
          ) : (
            <>
              <Link
                to={session?.role === "warga" ? "/portal" : "/login"}
                className="bg-desa-orangeAccent hover:bg-orange-300 text-desa-dark font-bold px-2.5 sm:px-4 h-10 inline-flex items-center rounded-lg text-xs sm:text-sm whitespace-nowrap transition"
              >
                Portal<span className="max-[479px]:sr-only">&nbsp;Warga</span>
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-white/30 hover:bg-white/15"
                aria-label={mobileOpen ? "Tutup menu" : "Menu"}
                aria-expanded={mobileOpen}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d={mobileOpen ? "M5 5L19 19M19 5L5 19" : "M3 5H21M3 12H21M3 19H21"} />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      {!isPortalWarga && mobileOpen && (
        <div className="lg:hidden bg-desa-blueDeep border-t border-white/15 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 px-3 rounded-md text-sm ${
                isNavActive(item.path)
                  ? "bg-white/15 text-orange-200 font-semibold"
                  : "text-blue-50 hover:bg-white/10"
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
