import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useDesaData } from "../../../context/DesaDataContext";
import { CMS_MENU_META, STAFF_DASHBOARD_PATH, STAFF_ROLE_CONFIG } from "../../../config/staffRoles";

export const AdminProfilView: React.FC = () => {
  const { session } = useAuth();
  const { desaSettings } = useDesaData();

  if (!session?.staff) return null;

  const staff = session.staff;
  const config = STAFF_ROLE_CONFIG[staff.role];
  const modulList = config.permissions.filter((m) => m !== "profil");

  const initials = staff.nama
    .split(" ")
    .filter((p) => p.length > 0 && !p.includes("."))
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("") || "PD";

  return (
    <div className="max-w-3xl space-y-5">
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="p-6 flex flex-wrap items-center gap-5 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full bg-desa-blue text-white font-heading font-bold text-xl flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="space-y-1 min-w-0 flex-1">
            <span className="inline-block text-caption font-semibold px-2.5 py-0.5 rounded status-info border">
              {config.label}
            </span>
            <h3 className="font-heading text-xl font-bold text-desa-dark">{staff.nama}</h3>
            <p className="text-xs text-slate-500">
              {staff.jabatan} — Pemerintah {desaSettings.namaDesa}
            </p>
          </div>
        </div>

        <dl className="p-6 grid sm:grid-cols-2 gap-4 text-sm">
          <div className="p-3.5 bg-slate-50 rounded-md border border-slate-200">
            <dt className="text-xs text-slate-500">Nama Lengkap</dt>
            <dd className="font-semibold text-desa-dark mt-0.5">{staff.nama}</dd>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-md border border-slate-200">
            <dt className="text-xs text-slate-500">Jabatan</dt>
            <dd className="font-semibold text-desa-dark mt-0.5">{staff.jabatan}</dd>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-md border border-slate-200">
            <dt className="text-xs text-slate-500">NIP / Nomor Induk Perangkat</dt>
            <dd className="font-mono font-semibold text-desa-dark mt-0.5">{staff.nip}</dd>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-md border border-slate-200">
            <dt className="text-xs text-slate-500">Username Akun</dt>
            <dd className="font-mono font-semibold text-desa-dark mt-0.5">{staff.username}</dd>
          </div>
        </dl>

        <div className="px-6 pb-6 space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase">
            Kewenangan & Modul Kerja
          </p>
          <p className="text-xs text-slate-600">{config.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {modulList.map((key) => {
              const meta = CMS_MENU_META[key];
              return (
                <Link
                  key={key}
                  to={`${STAFF_DASHBOARD_PATH}/${meta.slug}`}
                  className="text-xs font-semibold bg-desa-blueLight hover:bg-blue-100 text-desa-blue hover:text-desa-blueDeep px-3 py-1.5 rounded-md transition"
                >
                  {meta.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
