import { CmsMenuKey, StaffRole } from "../types/desa";

export const STAFF_LOGIN_PATH = "/admin";
export const STAFF_DASHBOARD_PATH = "/admin/dashboard";

export interface StaffRoleConfig {
  role: StaffRole;
  label: string;
  panelTitle: string;
  loginPath: string;
  dashboardPath: string;
  description: string;
  permissions: CmsMenuKey[];
  canApproveFinalSurat: boolean;
}

export const STAFF_ROLE_CONFIG: Record<StaffRole, StaffRoleConfig> = {
  admin_it: {
    role: "admin_it",
    label: "Admin IT Desa",
    panelTitle: "Admin IT Desa",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Pengelolaan tampilan website desa: identitas, logo, nomor WA, alamat kantor, hero, dan profil desa.",
    permissions: [
      "profil",
      "tampilan",
      "berita",
      "pengumuman",
      "umkm",
      "lembaga",
    ],
    canApproveFinalSurat: false,
  },
  kades: {
    role: "kades",
    label: "Kepala Desa",
    panelTitle: "Kepala Desa",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Pengesahan akhir surat (ACC Kades), pengawasan APBDes, regulasi, dan seluruh data desa.",
    permissions: [
      "profil",
      "tampilan",
      "surat",
      "penduduk",
      "bansos",
      "berita",
      "pengumuman",
      "umkm",
      "hukum",
      "lembaga",
      "anggaran",
    ],
    canApproveFinalSurat: true,
  },
  sekdes: {
    role: "sekdes",
    label: "Sekretaris Desa",
    panelTitle: "Sekretaris Desa",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Koordinasi administrasi desa, verifikasi surat, kependudukan, bansos, regulasi, dan APBDes.",
    permissions: [
      "profil",
      "surat",
      "penduduk",
      "bansos",
      "berita",
      "pengumuman",
      "umkm",
      "hukum",
      "lembaga",
      "anggaran",
    ],
    canApproveFinalSurat: false,
  },
  kaur_keuangan: {
    role: "kaur_keuangan",
    label: "Kaur Keuangan",
    panelTitle: "Kaur Keuangan",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Pengelolaan APBDes, realisasi pendapatan, pelaksanaan belanja, dan pembiayaan.",
    permissions: ["profil", "anggaran"],
    canApproveFinalSurat: false,
  },
  kaur_umum: {
    role: "kaur_umum",
    label: "Kaur Umum",
    panelTitle: "Kaur Umum",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Tata usaha umum, publikasi berita desa, pengumuman resmi, dan data lembaga desa.",
    permissions: ["profil", "berita", "pengumuman", "lembaga"],
    canApproveFinalSurat: false,
  },
  kaur_perencanaan: {
    role: "kaur_perencanaan",
    label: "Kaur Perencanaan",
    panelTitle: "Kaur Perencanaan",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Perencanaan APBDes/RKPDes serta dokumentasi produk hukum dan regulasi desa.",
    permissions: ["profil", "anggaran", "hukum"],
    canApproveFinalSurat: false,
  },
  kasi_pelayanan: {
    role: "kasi_pelayanan",
    label: "Kasi Pelayanan",
    panelTitle: "Kasi Pelayanan",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Pelayanan loket surat warga, verifikasi persyaratan berkas, dan Lapak UMKM.",
    permissions: ["profil", "surat", "umkm"],
    canApproveFinalSurat: false,
  },
  kasi_pemerintahan: {
    role: "kasi_pemerintahan",
    label: "Kasi Pemerintahan",
    panelTitle: "Kasi Pemerintahan",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Database kependudukan (NIK/KK), produk hukum pemerintahan, dan lembaga kemasyarakatan.",
    permissions: ["profil", "penduduk", "hukum", "lembaga"],
    canApproveFinalSurat: false,
  },
  kasi_kesejahteraan: {
    role: "kasi_kesejahteraan",
    label: "Kasi Kesejahteraan",
    panelTitle: "Kasi Kesejahteraan",
    loginPath: STAFF_LOGIN_PATH,
    dashboardPath: STAFF_DASHBOARD_PATH,
    description: "Pengelolaan data penerima bantuan sosial (bansos), UMKM warga, dan berita kesra.",
    permissions: ["profil", "bansos", "umkm", "berita"],
    canApproveFinalSurat: false,
  },
};

export const ALL_STAFF_ROLES: StaffRoleConfig[] = Object.values(STAFF_ROLE_CONFIG);

export const CMS_MENU_META: Record<CmsMenuKey, { label: string; slug: string; description: string }> = {
  profil: { label: "Profil Saya", slug: "profil", description: "Informasi akun dan hak akses perangkat desa" },
  tampilan: { label: "Pengaturan Tampilan", slug: "tampilan", description: "Identitas desa, logo, nomor WA, alamat, dan profil" },
  surat: { label: "Layanan Surat", slug: "surat", description: "Verifikasi berkas dan antrean surat" },
  penduduk: { label: "Data Penduduk", slug: "penduduk", description: "Master data NIK, KK, dan alamat warga" },
  bansos: { label: "Data Bansos", slug: "bansos", description: "Penetapan program bantuan sosial warga" },
  berita: { label: "Berita Desa", slug: "berita", description: "Publikasi artikel berita desa" },
  pengumuman: { label: "Pengumuman", slug: "pengumuman", description: "Banner dan arsip pengumuman" },
  umkm: { label: "Lapak UMKM", slug: "umkm", description: "Katalog produk usaha warga" },
  hukum: { label: "Produk Hukum", slug: "hukum", description: "Perdes, Perkades, dan SK Kades" },
  lembaga: { label: "Lembaga Desa", slug: "lembaga", description: "Profil lembaga mitra desa" },
  anggaran: { label: "APBDes", slug: "anggaran", description: "Realisasi dan pagu anggaran" },
};

export function hasCmsPermission(role: StaffRole, menu: CmsMenuKey): boolean {
  return STAFF_ROLE_CONFIG[role].permissions.includes(menu);
}
