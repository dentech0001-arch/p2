import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useDesaData } from "../../../context/DesaDataContext";
import { CmsMenuKey } from "../../../types/desa";
import { CMS_MENU_META, STAFF_DASHBOARD_PATH, STAFF_ROLE_CONFIG } from "../../../config/staffRoles";

export const CmsRingkasanView: React.FC = () => {
  const { session } = useAuth();
  const {
    suratList,
    wargaList,
    beritaList,
    pengumumanList,
    umkmList,
    hukumList,
    lembagaList,
    anggaranList,
  } = useDesaData();

  if (!session?.staff) return null;

  const config = STAFF_ROLE_CONFIG[session.staff.role];
  const suratBaru = suratList.filter((s) => s.tahap === 1 || s.tahap === 2).length;
  const suratAccKades = suratList.filter((s) => s.tahap === 3).length;
  const bansosCount = wargaList.filter((w) => w.statusBansos !== "Tidak Terdaftar (Mandiri)").length;

  const countsByMenu: Partial<Record<CmsMenuKey, string>> = {
    tampilan: "Logo, WA, Alamat & Profil",
    surat: `${suratList.length} berkas (${suratBaru} baru, ${suratAccKades} tunggu Kades)`,
    penduduk: `${wargaList.length} KK tercatat`,
    bansos: `${bansosCount} penerima aktif`,
    berita: `${beritaList.length} artikel`,
    pengumuman: `${pengumumanList.length} pengumuman`,
    umkm: `${umkmList.length} produk`,
    hukum: `${hukumList.length} dokumen`,
    lembaga: `${lembagaList.length} lembaga`,
    anggaran: `${anggaranList.length} pos anggaran`,
    ekspor: "Unduh CSV / JSON NoSQL",
  };

  const accessibleModules = config.permissions.filter((m) => m !== "ringkasan");

  return (
    <div className="space-y-5">
      <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-desa-dark">
            Selamat datang, {session.staff.nama} ({config.label})
          </p>
          <p className="text-xs text-slate-500">{config.description}</p>
        </div>
        {config.canApproveFinalSurat && (
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded">
            Otoritas ACC Final Surat
          </span>
        )}
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
          <h3 className="text-xs font-bold uppercase text-slate-600">
            Modul Tersedia Sesuai Jabatan ({accessibleModules.length})
          </h3>
        </div>
        <div className="divide-y divide-slate-200">
          {accessibleModules.map((menuKey) => {
            const meta = CMS_MENU_META[menuKey];
            const to = `${STAFF_DASHBOARD_PATH}/${meta.slug}`;
            return (
              <div key={menuKey} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50">
                <div>
                  <p className="text-sm font-semibold text-desa-dark">{meta.label}</p>
                  <p className="text-xs text-slate-500">{meta.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-slate-600">
                    {countsByMenu[menuKey]}
                  </span>
                  <Link
                    to={to}
                    className="bg-desa-blue hover:bg-desa-blueDeep text-white text-xs font-semibold px-3 py-1.5 rounded-md transition"
                  >
                    Buka
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
