import { Clock3, Phone } from "lucide-react";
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

  const isWarga = session?.role === "warga" && Boolean(session.warga);
  const isPortalWarga = pathname.startsWith("/portal") && isWarga;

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
    <header className="sticky top-0 z-40 bg-white text-desa-dark border-b border-slate-200">
      {!isPortalWarga && (
        <div className="bg-desa-dark text-blue-50 text-xs hidden sm:block">
          <div className="page-width min-h-9 flex items-center justify-between gap-4 py-1">
            <span>{desaSettings.tagline}</span>
            <div className="flex items-center gap-5 shrink-0">
              <span className="hidden md:flex items-center gap-2">
                <Clock3 size={15} className="text-desa-orange" /> {desaSettings.jamPelayanan}
              </span>
              <a href={`tel:${desaSettings.noHotlineDisplay.replace(/[^+0-9]/g, "")}`} className="flex items-center gap-2 text-white font-semibold hover:underline">
                <Phone size={14} className="text-desa-orange" /> {desaSettings.noHotlineDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3 sm:px-6 min-h-16 sm:min-h-[72px] flex items-center justify-between gap-2 sm:gap-3">
        {isPortalWarga ? (
          <div className="min-w-0 flex-1 py-2">
            <DesaLogo variant="dark" size="sm" />
          </div>
        ) : (
          <Link
            to="/"
            className="min-w-0 flex-1 py-2 lg:flex-initial"
          >
            <span className="sr-only">Beranda </span>
            <DesaLogo variant="dark" size="sm" />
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
                  aria-current={active ? "page" : undefined}
                  className={`h-full inline-flex items-center border-b-[3px] whitespace-nowrap transition-colors ${
                    active
                      ? "border-desa-orange text-desa-blue font-bold"
                      : "border-transparent text-slate-700 hover:text-desa-blue hover:border-desa-blueSky"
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
              className="bg-white hover:bg-desa-blueLight border border-desa-blue text-desa-blue font-semibold px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm whitespace-nowrap transition"
            >
              Keluar
            </button>
          ) : (
            <>
              <Link
                to={isWarga ? "/portal" : "/login"}
                className="bg-desa-blue hover:bg-desa-blueDeep text-white font-bold px-2.5 sm:px-5 h-10 inline-flex items-center rounded-md text-xs sm:text-sm whitespace-nowrap transition"
              >
                {isWarga ? (
                  <>Portal<span className="max-[479px]:sr-only">&nbsp;Warga</span></>
                ) : "Login"}
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-desa-blueSky text-desa-blue hover:bg-desa-blueLight"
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
        <div className="lg:hidden bg-white shadow-lg border-t border-slate-200 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={isNavActive(item.path) ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 px-3 rounded-md text-sm ${
                isNavActive(item.path)
                  ? "bg-desa-blueLight text-desa-blueDeep font-bold border-l-4 border-desa-blue"
                  : "text-slate-700 hover:bg-desa-blueLight"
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
