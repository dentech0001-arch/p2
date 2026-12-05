import React from "react";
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
          Kembali ke Ringkasan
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
    }) || "ringkasan";

  const handleLogout = () => {
    logout();
    navigate(STAFF_LOGIN_PATH);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <aside className="lg:w-60 bg-slate-900 text-slate-200 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-4 border-b border-slate-800 space-y-2.5">
            <DesaLogo variant="light" size="sm" />
            <div className="pt-2 border-t border-slate-800 space-y-0.5">
              <p className="text-[11px] font-semibold uppercase text-amber-300">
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
                  end={key === "ringkasan"}
                  className={({ isActive }) =>
                    `w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition ${
                      isActive
                        ? "bg-white/10 text-white font-semibold border-l-2 border-desa-orange"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <span>{meta.label}</span>
                  {typeof badge === "number" && (
                    <span className="text-[11px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono">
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
        <header className="bg-white border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-lg text-desa-dark">
              {CMS_MENU_META[activeMenu].label}
            </h2>
            <p className="text-xs text-slate-500">
              {session.staff.jabatan} • NIP {session.staff.nip}
            </p>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded ${roleConfig.badgeClass}`}>
            {roleConfig.label}
          </span>
        </header>

        <main className="p-5 max-w-7xl w-full mx-auto space-y-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
