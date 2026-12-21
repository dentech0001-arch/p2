import { ArrowRight, CalendarDays, CheckCircle2, ChevronRight, FileCheck2, FileText, Inbox } from "lucide-react";
import { Link } from "react-router-dom";
import { CMS_MENU_META, STAFF_ROLE_CONFIG } from "../../../config/staffRoles";
import { ANTREAN_SURAT, statusClass, TAHAP_LABELS } from "../../../config/surat";
import { useAuth } from "../../../context/AuthContext";
import { useDesaData } from "../../../context/DesaDataContext";
import type { CmsMenuKey } from "../../../types/desa";
import { menuIcons, menuPath } from "../menu";

const queueIcons = { verifikasi: Inbox, kades: FileCheck2, selesai: CheckCircle2 };
const today = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full", timeZone: "Asia/Jakarta",
});

export function AdminOverview() {
  const { session } = useAuth();
  const data = useDesaData();
  if (!session?.staff) return null;

  const { nama, role } = session.staff;
  const config = STAFF_ROLE_CONFIG[role];
  const firstName = nama.split(" ").find(word => word && !word.includes("."))?.replace(",", "");
  const canManageSurat = config.permissions.includes("surat");
  const queues = ANTREAN_SURAT.map(q => ({
    ...q, count: data.suratList.filter(s => q.cocok(s.tahap)).length,
    path: `${menuPath("surat")}?antrean=${q.id}`,
  }));
  const priority = queues.find(q => q.id === (config.canApproveFinalSurat ? "kades" : "verifikasi"));
  const recent = canManageSurat
    ? [...data.suratList].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 5)
    : [];
  const totals: Partial<Record<CmsMenuKey, number>> = {
    penduduk: data.wargaList.length,
    bansos: data.wargaList.filter(w => w.statusBansos !== "Tidak Terdaftar (Mandiri)").length,
    berita: data.beritaList.length,
    pengumuman: data.pengumumanList.length,
    hukum: data.hukumList.length,
    umkm: data.umkmList.length,
    lembaga: data.lembagaList.length,
    anggaran: data.anggaranList.length,
  };
  const modules = config.permissions.filter(key => key !== "profil" && key !== "surat");
  const shortcuts = canManageSurat ? modules.filter(key => key !== "tampilan").slice(0, 4) : modules;

  return (
    <div className="space-y-5 sm:space-y-7">
      <section className="bg-white border border-slate-200 overflow-hidden rounded-lg">
        <div className="relative bg-desa-laut text-white">
          <div className="relative z-10 px-5 pt-5 sm:p-8 sm:w-[55%] xl:p-10">
            <p className="flex items-center gap-2 text-sm text-blue-50">
              <CalendarDays size={16} />{today.format(new Date())}
            </p>
            <h1 className="font-display font-semibold text-2xl leading-tight sm:text-3xl xl:text-[2.5rem] mt-3">
              Selamat datang, {firstName || config.label}
            </h1>
            {canManageSurat && priority ? (
              priority.count > 0 ? (
                <Link to={priority.path} className="inline-flex items-center gap-2 mt-2 text-sm sm:text-base font-medium hover:underline underline-offset-4">
                  {priority.count} surat menunggu {priority.label.toLowerCase()} Anda
                  <ArrowRight size={20} className="text-desa-orange shrink-0" />
                </Link>
              ) : <p className="mt-2">Semua surat untuk Anda sudah ditinjau.</p>
            ) : <p className="mt-2">{config.label} · {data.desaSettings.namaDesa}</p>}
          </div>
          <img src="/bentang-desa.svg" alt="" className="w-[87%] max-w-[380px] ml-auto sm:absolute sm:bottom-0 sm:right-0 sm:w-[55%] sm:max-w-none sm:h-full object-right-bottom object-contain" />
        </div>
        {canManageSurat && (
          <div className="grid grid-cols-3 divide-x divide-slate-200 py-4 sm:py-5">
            {queues.map(({ id, label, count, path }) => {
              const Icon = queueIcons[id];
              return (
                <Link to={path} key={id} className="group flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 hover:bg-desa-blueLight">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${priority?.id === id ? "text-desa-orangeEdge" : "text-desa-blue"}`} />
                    <strong className="text-2xl sm:text-3xl tabular-nums">{count}</strong>
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 font-medium group-hover:underline">{label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
      <div className={canManageSurat ? "grid gap-6 xl:grid-cols-[2fr_1fr] items-start" : ""}>
        {canManageSurat && (
          <section className="bg-white rounded-lg border border-slate-200">
            <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-slate-200">
              <h2 className="font-bold text-base sm:text-xl">Pengajuan terbaru</h2>
              <Link to={menuPath("surat")} className="flex items-center gap-1 text-desa-blue font-semibold text-xs sm:text-sm hover:underline">
                Semua surat <ArrowRight size={16} />
              </Link>
            </div>
            <ul className="divide-y divide-slate-200">
              {recent.map(s => (
                <li key={s._id}>
                  <Link to={`${menuPath("surat")}?tiket=${encodeURIComponent(s.nomorTiket)}`}
                    className="group flex items-center px-4 py-4 sm:px-6 sm:py-5 gap-2 sm:gap-4 hover:bg-slate-50">
                    <FileText className="hidden sm:block text-desa-blue shrink-0" size={22} />
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm sm:text-base group-hover:text-desa-blue">{s.jenisSurat.split(" (")[0]}</p>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">{s.nomorTiket} · {s.tanggal}</p>
                      </div>
                      <span className={`w-fit shrink-0 text-xs font-semibold px-2 py-1 rounded ${statusClass(s.tahap)}`}>
                        {TAHAP_LABELS[s.tahap]}
                      </span>
                    </div>
                    <ChevronRight className="text-slate-500 shrink-0" size={17} />
                  </Link>
                </li>
              ))}
            </ul>
            {!recent.length && <p className="p-6 text-slate-500">Belum ada pengajuan surat.</p>}
          </section>
        )}
        <section className="bg-white rounded-lg border border-slate-200">
          <h2 className="font-bold text-base sm:text-xl px-4 sm:px-6 py-4 border-b border-slate-200">
            {canManageSurat ? "Data desa" : "Modul kerja"}
          </h2>
          <ul className="divide-y divide-slate-200">
            {shortcuts.map(key => {
              const Icon = menuIcons[key];
              const meta = CMS_MENU_META[key];
              return (
                <li key={key}>
                  <Link to={menuPath(key)} className="flex items-center gap-3 px-4 sm:px-6 py-5 hover:bg-slate-50 text-sm">
                    <Icon size={20} className="text-desa-blue" />
                    <div className="flex-1">
                      <strong>{meta.label}</strong>
                      {!canManageSurat && <p className="text-slate-500 mt-1">{meta.description}</p>}
                    </div>
                    <span className="text-slate-600 font-semibold">{totals[key]}</span>
                    <ChevronRight className="text-slate-500" size={17} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
