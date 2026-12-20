import type { TahapSurat } from "../types/desa";

export const TAHAP_LABELS: Record<TahapSurat, string> = {
  1: "Diajukan Warga",
  2: "Diverifikasi Petugas",
  3: "Diproses Kepala Desa",
  4: "Selesai / Siap Diambil",
  perbaikan: "Perlu Perbaikan",
  ditolak: "Ditolak",
};

export const TAHAP_NORMAL = [1, 2, 3, 4] as const;

export function labelTahap(tahap: TahapSurat) {
  return typeof tahap === "number" ? `${tahap}. ${TAHAP_LABELS[tahap]}` : TAHAP_LABELS[tahap];
}

export function statusClass(tahap: TahapSurat) {
  switch (tahap) {
    case "ditolak": return "status-error";
    case "perbaikan": return "status-warning";
    case 4: return "status-success";
    default: return "status-info";
  }
}
