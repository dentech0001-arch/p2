import { ArrowUpRight, ChevronRight, CircleUser, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { menuIcons, menuPath } from "./menu";
import { ANTREAN_SURAT } from "../../config/surat";
import React, { useEffect, useRef, useState } from "react";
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
        <p className="text-xs font-bold uppercase text-red-700">Akses Ditolak (403)</p>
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
          Kembali ke dasbor
        </Link>
      </div>
    );
  }

  return <>{children}</>;
};

const groups: { title: string; keys: CmsMenuKey[] }[] = [
  { title: "Pelayanan", keys: ["surat", "penduduk", "bansos", "umkm"] },
  { title: "Informasi desa", keys: ["berita", "pengumuman", "lembaga", "hukum", "anggaran"] },
  { title: "Pengaturan", keys: ["tampilan", "profil"] },
];

const navStyle = ({ isActive }: { isActive: boolean }) =>
  "flex items-center gap-3 text-sm px-3 py-2.5 rounded-md " +
  (isActive ? "bg-desa-blue font-bold text-white" : "text-blue-50 hover:bg-white/10");

export const AdminDashboardShell: React.FC = () => {
  const { session, logout } = useAuth();
  const { suratList } = useDesaData();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  if (!session?.staff || session.role === "warga") {
    return <Navigate to={STAFF_LOGIN_PATH} replace />;
  }

  const staff = session.staff;
  const config = STAFF_ROLE_CONFIG[staff.role];
  const active = config.permissions.find(key => pathname === menuPath(key));
  const queue = ANTREAN_SURAT.find(q => q.id === (config.canApproveFinalSurat ? "kades" : "verifikasi"));
  const pending = suratList.filter(s => queue?.cocok(s.tahap)).length;

  return (
    <div className="min-h-screen lg:flex">
      <aside
        onKeyDown={e => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            toggleRef.current?.focus();
          }
        }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
        className="sticky top-0 z-40 bg-desa-dark text-white lg:w-64 lg:h-screen lg:overflow-y-auto lg:flex lg:flex-col shrink-0"
      >
        <div className="flex items-center justify-between gap-3 min-h-16 lg:min-h-[76px] py-2 px-4 lg:px-5 border-b border-white/15">
          <Link to={STAFF_DASHBOARD_PATH} onClick={() => setOpen(false)} className="min-w-0">
            <DesaLogo size="sm" variant="light" subtitle="Administrasi desa" />
          </Link>
          <button
            ref={toggleRef}
            aria-label="Menu Admin" aria-expanded={open} aria-controls="menu-admin"
            onClick={() => setOpen(!open)} className="lg:hidden p-2"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="menu-admin" aria-label="Administrasi"
          className={`${open ? "flex" : "hidden"} lg:flex flex-col flex-1 max-lg:absolute max-lg:w-full max-lg:shadow-lg max-lg:max-h-[75dvh] max-lg:overflow-y-auto bg-desa-dark`}
        >
          <div className="p-3 lg:pt-5 flex-1">
            <NavLink to={STAFF_DASHBOARD_PATH} end onClick={() => setOpen(false)} className={navStyle}>
              <LayoutDashboard size={18} /> Dasbor
            </NavLink>
            {groups.map(({ title, keys }) => {
              const visible = keys.filter(key => hasCmsPermission(staff.role, key));
              if (!visible.length) return null;
              return (
                <div key={title} className="mt-5">
                  <p className="px-3 mb-1.5 text-caption uppercase font-semibold tracking-widest text-desa-blueSky">{title}</p>
                  {visible.map(key => {
                    const Icon = menuIcons[key];
                    return (
                      <NavLink key={key} to={menuPath(key)} onClick={() => setOpen(false)} className={navStyle}>
                        <Icon size={18} />{CMS_MENU_META[key].label}
                        {key === "surat" && pending > 0 && (
                          <span className="ml-auto bg-desa-orange text-desa-dark font-bold text-xs rounded px-1.5">{pending}</span>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <div className="border-t border-white/15 p-3">
            <Link to="/" className={navStyle({ isActive: false })}><ArrowUpRight size={18} /> Lihat situs desa</Link>
            <button className={navStyle({ isActive: false }) + " w-full"} onClick={() => { logout(); navigate(STAFF_LOGIN_PATH); }}>
              <LogOut size={18} /> Keluar
            </button>
          </div>
        </nav>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="hidden lg:flex items-center justify-between px-8 border-b border-slate-200 bg-white min-h-[76px] text-sm">
          <div className="flex items-center gap-3">
            <Link to={STAFF_DASHBOARD_PATH} className="text-slate-500 hover:underline">Administrasi</Link>
            <ChevronRight size={16} className="text-slate-500" />
            {active ? <h1 className="font-bold">{CMS_MENU_META[active].label}</h1> : <strong>Dasbor</strong>}
          </div>
          <Link to={menuPath("profil")} className="flex items-center gap-3 hover:text-desa-blue">
            <CircleUser strokeWidth={1.5} className="text-desa-blue" size={32} />
            <div><strong>{staff.nama}</strong><p className="text-slate-500 text-xs">{config.label}</p></div>
          </Link>
        </header>
        <main className="p-4 sm:p-6 xl:p-8 max-w-7xl mx-auto space-y-5">
          {active && <h1 className="lg:hidden text-2xl font-display font-bold">{CMS_MENU_META[active].label}</h1>}
          <Outlet />
        </main>
      </div>
    </div>
  );
};
