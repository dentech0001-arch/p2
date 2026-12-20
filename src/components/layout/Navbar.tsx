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
    <header className="sticky top-0 z-40 bg-desa-blue text-white border-b border-desa-blueDeep shadow-sm">
      {!isPortalWarga && (
        <div className="bg-[#0B2239] text-slate-200 text-[11px] hidden sm:block">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="truncate">{desaSettings.tagline}</span>
              <span className="text-slate-500 hidden md:inline">|</span>
              <span className="hidden md:inline whitespace-nowrap">{desaSettings.jamPelayanan}</span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="whitespace-nowrap text-amber-300 font-medium">
                Hotline: {desaSettings.noHotlineDisplay}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {isPortalWarga ? (
          <div className="min-w-0 flex-1">
            <DesaLogo variant="light" size="sm" />
          </div>
        ) : (
          <Link
            to="/"
            aria-label={`Beranda ${desaSettings.namaDesa}`}
            className="min-w-0 flex-1 lg:flex-initial lg:max-w-[230px] xl:max-w-none"
          >
            <DesaLogo variant="light" size="sm" />
          </Link>
        )}

        {!isPortalWarga && (
          <nav className="hidden lg:flex items-center gap-5 text-[13px] xl:text-sm font-medium shrink-0 h-full">
            {navItems.map((item) => {
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`h-full inline-flex items-center border-b-2 whitespace-nowrap transition-colors ${
                    active
                      ? "border-amber-300 text-white font-semibold"
                      : "border-transparent text-emerald-50/85 hover:text-white"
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
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm whitespace-nowrap transition"
            >
              Keluar (Logout)
            </button>
          ) : (
            <>
              {session?.role === "warga" && session.warga ? (
                <Link
                  to="/portal"
                  className="bg-amber-400 hover:bg-amber-300 text-[#0B2239] font-bold px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm whitespace-nowrap transition"
                >
                  Portal ({session.warga.nama.split(" ")[0]})
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="bg-amber-400 hover:bg-amber-300 text-[#0B2239] font-bold px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm whitespace-nowrap transition"
                >
                  Portal Warga
                </Link>
              )}

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden px-2.5 py-2 rounded-md border border-white/25 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 whitespace-nowrap"
                aria-label="Menu"
              >
                {mobileOpen ? "Tutup" : "Menu"}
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
                  ? "bg-white/15 text-amber-300 font-semibold"
                  : "text-emerald-50 hover:bg-white/10"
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
