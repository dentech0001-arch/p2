import React, { useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { CmsMenuKey } from "../../types/desa";
import {
  CMS_MENU_META,
  STAFF_DASHBOARD_PATH,
  STAFF_LOGIN_PATH,
  STAFF_ROLE_CONFIG,
  hasCmsPermission,
} from "../../config/staffRoles";
import { DesaLogo } from "../../components/brand/DesaLogo";

export const CmsPermissionGuard: React.FC<{
  menu: CmsMenuKey;
  children: React.ReactNode;
}> = ({ menu, children }) => {
  const { session } = useAuth();

  if (!session || session.role === "warga" || !session.staff) {
    return <Navigate to={STAFF_LOGIN_PATH} replace />;
  }

  const role = session.staff.role;
  const config = STAFF_ROLE_CONFIG[role];

  if (!hasCmsPermission(role, menu)) {
    return (
      <div className="bg-white p-6 rounded-lg border border-red-200 max-w-lg mx-auto space-y-3">
        <p className="text-xs font-bold uppercase text-red-600">Akses Ditolak (403)</p>
        <h3 className="font-semibold text-lg text-desa-dark">
          Halaman Tidak Tersedia untuk {config.label}
        </h3>
        <p className="text-sm text-slate-600">
          Akun Anda tidak memiliki izin untuk mengakses modul {CMS_MENU_META[menu].label}.
        </p>
        <Link
          to={STAFF_DASHBOARD_PATH}
          className="inline-block bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-md"
        >
          Kembali ke Profil Saya
        </Link>
      </div>
    );
  }

  return <>{children}</>;
};

export const AdminDashboardShell: React.FC = () => {
  const { session, logout } = useAuth();
  const {
    suratList,
    wargaList,
    beritaList,
    pengumumanList,
    umkmList,
    hukumList,
    lembagaList,
  } = useDesaData();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!session || session.role === "warga" || !session.staff) {
    return <Navigate to={STAFF_LOGIN_PATH} replace />;
  }

  const currentRole = session.staff.role;
  const roleConfig = STAFF_ROLE_CONFIG[currentRole];
  const isKades = currentRole === "kades";
  const suratBaru = suratList.filter((s) => s.tahap === 1 || s.tahap === 2).length;
  const suratAccKades = suratList.filter((s) => s.tahap === 3).length;
  const bansosCount = wargaList.filter((w) => w.statusBansos !== "Tidak Terdaftar (Mandiri)").length;

  const badgeCounts: Partial<Record<CmsMenuKey, number>> = {
    surat: isKades ? suratAccKades : suratBaru,
    penduduk: wargaList.length,
    bansos: bansosCount,
    berita: beritaList.length,
    pengumuman: pengumumanList.length,
    umkm: umkmList.length,
    hukum: hukumList.length,
    lembaga: lembagaList.length,
  };

  const activeMenu =
    roleConfig.permissions.find((key) => {
      const slug = CMS_MENU_META[key].slug;
      const target = slug ? `${STAFF_DASHBOARD_PATH}/${slug}` : STAFF_DASHBOARD_PATH;
      return pathname === target;
    }) || "profil";

  const handleLogout = () => {
    setMobileNavOpen(false);
    logout();
    navigate(STAFF_LOGIN_PATH);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Top Navbar khusus Mode Android / Mobile (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 bg-desa-dark text-white border-b border-white/10">
        <div className="px-4 min-h-16 py-2 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <DesaLogo variant="light" size="sm" />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className={`hidden sm:block text-caption font-semibold px-2 py-0.5 rounded ${roleConfig.badgeClass}`}>
              {roleConfig.label}
            </span>
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Menu Admin"
              className="px-2.5 py-1.5 rounded-md border border-slate-700 bg-slate-800 text-xs font-semibold text-white flex items-center gap-1.5"
            >
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                {mobileNavOpen ? (
                  <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
              <span>{mobileNavOpen ? "Tutup" : "Menu"}</span>
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="bg-slate-900 border-t border-slate-800 px-3 py-3 space-y-1 max-h-[75vh] overflow-y-auto">
            {roleConfig.permissions.map((key) => {
              const meta = CMS_MENU_META[key];
              const to = meta.slug ? `${STAFF_DASHBOARD_PATH}/${meta.slug}` : STAFF_DASHBOARD_PATH;
              const badge = badgeCounts[key];
              return (
                <NavLink
                  key={key}
                  to={to}
                  end={key === "profil"}
                  onClick={() => setMobileNavOpen(false)}
                  className={({ isActive }) =>
                    `w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition ${
                      isActive
                        ? "bg-white/10 text-white font-semibold border-l-2 border-desa-orangeAccent"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <span>{meta.label}</span>
                  {typeof badge === "number" && (
                    <span className="text-caption bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono">
                      {badge}
                    </span>
                  )}
                </NavLink>
              );
            })}

            <div className="pt-2 mt-2 border-t border-slate-800 flex items-center justify-between gap-2">
              <Link
                to="/"
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-1.5 rounded-md text-xs text-slate-300 hover:bg-slate-800"
              >
                Website Publik
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-md text-xs font-semibold bg-red-600 text-white"
              >
                Keluar (Logout)
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sidebar Kiri khusus Desktop (lg ke atas) */}
      <aside className="hidden lg:flex lg:w-60 bg-desa-dark text-slate-200 flex-col justify-between shrink-0">
        <div>
          <div className="p-4 border-b border-slate-800 space-y-2.5">
            <DesaLogo variant="light" size="sm" />
            <div className="pt-2 border-t border-slate-800 space-y-0.5">
              <p className="text-caption font-semibold uppercase text-orange-200">
                {roleConfig.panelTitle}
              </p>
              <p className="text-xs font-medium text-white truncate">{session.staff.nama}</p>
            </div>
          </div>

          <nav className="p-2.5 space-y-0.5">
            {roleConfig.permissions.map((key) => {
              const meta = CMS_MENU_META[key];
              const to = meta.slug ? `${STAFF_DASHBOARD_PATH}/${meta.slug}` : STAFF_DASHBOARD_PATH;
              const badge = badgeCounts[key];
              return (
                <NavLink
                  key={key}
                  to={to}
                  end={key === "profil"}
                  className={({ isActive }) =>
                    `w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition ${
                      isActive
                        ? "bg-white/10 text-white font-semibold border-l-2 border-desa-orangeAccent"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <span>{meta.label}</span>
                  {typeof badge === "number" && (
                    <span className="text-caption bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono">
                      {badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-800 space-y-1.5 text-xs">
          <Link
            to="/"
            className="block px-3 py-1.5 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            Lihat Website Publik
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-1.5 rounded-md text-red-300 hover:bg-red-950/60 hover:text-red-200 transition"
          >
            Keluar (Logout)
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-base sm:text-lg text-desa-dark">
              {CMS_MENU_META[activeMenu].label}
            </h2>
            <p className="text-xs text-slate-500">
              {session.staff.jabatan} • NIP {session.staff.nip}
            </p>
          </div>
          <span className={`hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded ${roleConfig.badgeClass}`}>
            {roleConfig.label}
          </span>
        </header>

        <main className="p-4 sm:p-5 max-w-7xl w-full mx-auto space-y-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
