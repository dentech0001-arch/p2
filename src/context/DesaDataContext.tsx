import React, { createContext, useContext, useEffect, useState } from "react";
import {
  PengajuanSurat,
  TahapSurat,
  BeritaItem,
  PengumumanItem,
  ProdukUMKM,
  AnggaranItem,
  WargaProfile,
  ProdukHukum,
  LembagaDesa,
  DokumenSyaratSurat,
  DesaSettings,
} from "../types/desa";
import {
  initialRiwayatSurat,
  initialBeritaDesa,
  initialPengumumanList,
  initialProdukUMKM,
  initialAnggaranList,
  initialWargaDatabase,
  initialProdukHukumList,
  initialLembagaDesaList,
  initialDesaSettings,
} from "../data/mockData";
import { TAHAP_LABELS, labelTahap } from "../config/surat";

export interface AjukanSuratInput {
  pemohon: {
    nama: string;
    nik: string;
    noHp?: string;
  };
  kodeSurat: string;
  jenisSurat: string;
  kategoriSurat: string;
  keperluan: string;
  dataTambahan: Record<string, string>;
  dokumenSyarat: DokumenSyaratSurat[];
}

type CreateDoc<T> = Omit<T, "_id" | "createdAt" | "updatedAt">;
type UpdateDoc<T> = Partial<Omit<T, "_id" | "createdAt" | "updatedAt">>;

interface DesaDataContextType {
  suratList: PengajuanSurat[];
  beritaList: BeritaItem[];
  pengumumanList: PengumumanItem[];
  umkmList: ProdukUMKM[];
  anggaranList: AnggaranItem[];
  wargaList: WargaProfile[];
  hukumList: ProdukHukum[];
  lembagaList: LembagaDesa[];
  desaSettings: DesaSettings;
  pengumumanText: string;

  // CRUD Surat
  ajukanSuratBaru: (item: AjukanSuratInput) => string;
  updateTahapSurat: (_id: string, nextTahap: TahapSurat, oleh: string, alasan?: string) => void;
  hapusSurat: (_id: string) => void;

  // CRUD Penduduk
  tambahWarga: (item: Omit<WargaProfile, "_id" | "createdAt" | "updatedAt" | "anggotaKeluarga">) => void;
  editWarga: (nikAsli: string, updated: UpdateDoc<WargaProfile>) => void;
  hapusWarga: (nik: string) => void;

  // CRUD Berita
  tambahBerita: (item: Omit<BeritaItem, "_id" | "createdAt" | "updatedAt" | "tanggal" | "slug">) => void;
  editBerita: (_id: string, updated: UpdateDoc<BeritaItem>) => void;
  hapusBerita: (_id: string) => void;

  // CRUD Pengumuman
  tambahPengumuman: (item: Omit<PengumumanItem, "_id" | "createdAt" | "updatedAt" | "tanggal">) => void;
  editPengumuman: (_id: string, updated: UpdateDoc<PengumumanItem>) => void;
  hapusPengumuman: (_id: string) => void;
  setPengumumanAktif: (_id: string) => void;

  // CRUD UMKM
  tambahUmkm: (item: CreateDoc<ProdukUMKM>) => void;
  editUmkm: (_id: string, updated: UpdateDoc<ProdukUMKM>) => void;
  hapusUmkm: (_id: string) => void;

  // CRUD Produk Hukum
  tambahHukum: (item: CreateDoc<ProdukHukum>) => void;
  editHukum: (_id: string, updated: UpdateDoc<ProdukHukum>) => void;
  hapusHukum: (_id: string) => void;

  // CRUD Lembaga Desa
  tambahLembaga: (item: Omit<LembagaDesa, "_id" | "createdAt" | "updatedAt" | "slug">) => void;
  editLembaga: (_id: string, updated: UpdateDoc<LembagaDesa>) => void;
  hapusLembaga: (_id: string) => void;

  // CRUD Anggaran
  updateAnggaran: (_id: string, nominal: string, desc: string) => void;

  // Pengaturan Tampilan Template Desa
  updateDesaSettings: (updated: UpdateDoc<DesaSettings>) => void;
  resetDesaSettings: () => void;

  // Impor CSV & Snapshot Data
  importCsvCollection: (collectionName: string, rows: Record<string, string>[]) => number;
  getNoSqlCollections: () => Record<string, unknown[]>;
}

const SETTINGS_STORAGE_KEY = "desa_digital_settings_v1";

const DesaDataContext = createContext<DesaDataContextType | undefined>(undefined);

const generateObjectId = (prefix: string) =>
  `${prefix}_${Date.now().toString(16)}${Math.floor(Math.random() * 9999)
    .toString(16)
    .padStart(4, "0")}`;

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const formatTodayId = () =>
  new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });

// Demo tanpa API: pertahankan surat hanya selama tab ini terbuka.
const SURAT_STORAGE_KEY = "desa_digital_surat_v1";

function loadSurat(): PengajuanSurat[] {
  try {
    const data = sessionStorage.getItem(SURAT_STORAGE_KEY);
    if (data) {
      const list = JSON.parse(data);
      if (Array.isArray(list)) return list;
    }
  } catch {
    // Mode privat tertentu tidak menyediakan penyimpanan sesi.
  }
  return initialRiwayatSurat;
}

function buatNomorTiket(terpakai: Set<string>) {
  const tahun = new Date().getFullYear();
  let nomor: string;
  do {
    const acak = crypto.getRandomValues(new Uint32Array(1))[0];
    nomor = `SRT-${tahun}-${acak.toString(16).toUpperCase().padStart(8, "0")}`;
  } while (terpakai.has(nomor));
  return nomor;
}

export const DesaDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [suratList, setSuratList] = useState<PengajuanSurat[]>(loadSurat);
  useEffect(() => {
    try {
      sessionStorage.setItem(SURAT_STORAGE_KEY, JSON.stringify(suratList));
    } catch {
      // Jika kuota habis, data tetap tersedia di memori.
    }
  }, [suratList]);

  const [beritaList, setBeritaList] = useState<BeritaItem[]>(initialBeritaDesa);
  const [pengumumanList, setPengumumanList] = useState<PengumumanItem[]>(initialPengumumanList);
  const [umkmList, setUmkmList] = useState<ProdukUMKM[]>(initialProdukUMKM);
  const [anggaranList, setAnggaranList] = useState<AnggaranItem[]>(initialAnggaranList);
  const [wargaList, setWargaList] = useState<WargaProfile[]>(initialWargaDatabase);
  const [hukumList, setHukumList] = useState<ProdukHukum[]>(initialProdukHukumList);
  const [lembagaList, setLembagaList] = useState<LembagaDesa[]>(initialLembagaDesaList);
  const [desaSettings, setDesaSettings] = useState<DesaSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      return saved ? { ...initialDesaSettings, ...JSON.parse(saved) } : initialDesaSettings;
    } catch {
      return initialDesaSettings;
    }
  });

  const aktifPengumuman = pengumumanList.find((p) => p.aktif) || pengumumanList[0];
  const pengumumanText = aktifPengumuman ? aktifPengumuman.isi : "Belum ada pengumuman resmi.";

  // --- SURAT ---
  const ajukanSuratBaru = (item: AjukanSuratInput) => {
    const now = new Date().toISOString();
    const baru: PengajuanSurat = {
      _id: generateObjectId("surat"),
      nomorTiket: buatNomorTiket(new Set(suratList.map((s) => s.nomorTiket))),
      pemohon: item.pemohon,
      kodeSurat: item.kodeSurat,
      jenisSurat: item.jenisSurat,
      kategoriSurat: item.kategoriSurat,
      keperluan: item.keperluan,
      dataTambahan: item.dataTambahan,
      dokumenSyarat: item.dokumenSyarat,
      tanggal: formatTodayId(),
      tahap: 1,
      riwayatTahap: [
        { tahap: 1, label: TAHAP_LABELS[1], oleh: item.pemohon.nama, waktu: now },
      ],
      createdAt: now,
      updatedAt: now,
    };
    setSuratList((prev) => [baru, ...prev]);
    return baru.nomorTiket;
  };

  const updateTahapSurat = (_id: string, nextTahap: TahapSurat, oleh: string, alasan?: string) => {
    const catatan = typeof nextTahap === "string" ? alasan?.trim() : undefined;
    if (typeof nextTahap === "string" && !catatan) return;
    const now = new Date().toISOString();
    setSuratList((prev) =>
      prev.map((s) =>
        s._id === _id
          ? {
              ...s,
              tahap: nextTahap,
              updatedAt: now,
              riwayatTahap: [
                ...s.riwayatTahap,
                { tahap: nextTahap, label: TAHAP_LABELS[nextTahap], oleh, waktu: now, alasan: catatan },
              ],
            }
          : s
      )
    );
  };

  const hapusSurat = (_id: string) => {
    setSuratList((prev) => prev.filter((s) => s._id !== _id));
  };

  // --- PENDUDUK ---
  const tambahWarga = (item: Omit<WargaProfile, "_id" | "createdAt" | "updatedAt" | "anggotaKeluarga">) => {
    const now = new Date().toISOString();
    setWargaList((prev) => [
      {
        ...item,
        _id: generateObjectId("warga"),
        anggotaKeluarga: [
          { nama: item.nama, nik: item.nik, hubungan: "Kepala Keluarga", pekerjaan: "Wiraswasta" },
        ],
        createdAt: now,
        updatedAt: now,
      },
      ...prev,
    ]);
  };

  const editWarga = (nikAsli: string, updated: UpdateDoc<WargaProfile>) => {
    const now = new Date().toISOString();
    setWargaList((prev) =>
      prev.map((w) => (w.nik === nikAsli ? { ...w, ...updated, updatedAt: now } : w))
    );
  };

  const hapusWarga = (nik: string) => {
    setWargaList((prev) => prev.filter((w) => w.nik !== nik));
  };

  // --- BERITA ---
  const tambahBerita = (item: Omit<BeritaItem, "_id" | "createdAt" | "updatedAt" | "tanggal" | "slug">) => {
    const now = new Date().toISOString();
    setBeritaList((prev) => [
      {
        ...item,
        _id: generateObjectId("berita"),
        slug: toSlug(item.judul),
        tanggal: formatTodayId(),
        createdAt: now,
        updatedAt: now,
      },
      ...prev,
    ]);
  };

  const editBerita = (_id: string, updated: UpdateDoc<BeritaItem>) => {
    const now = new Date().toISOString();
    setBeritaList((prev) =>
      prev.map((b) =>
        b._id === _id
          ? {
              ...b,
              ...updated,
              slug: updated.judul ? toSlug(updated.judul) : b.slug,
              updatedAt: now,
            }
          : b
      )
    );
  };

  const hapusBerita = (_id: string) => {
    setBeritaList((prev) => prev.filter((b) => b._id !== _id));
  };

  // --- PENGUMUMAN ---
  const tambahPengumuman = (item: Omit<PengumumanItem, "_id" | "createdAt" | "updatedAt" | "tanggal">) => {
    const now = new Date().toISOString();
    const newId = generateObjectId("pengumuman");
    setPengumumanList((prev) => [
      {
        ...item,
        _id: newId,
        tanggal: formatTodayId(),
        createdAt: now,
        updatedAt: now,
      },
      ...prev.map((p) => (item.aktif ? { ...p, aktif: false } : p)),
    ]);
  };

  const editPengumuman = (_id: string, updated: UpdateDoc<PengumumanItem>) => {
    const now = new Date().toISOString();
    setPengumumanList((prev) =>
      prev.map((p) => {
        if (p._id === _id) return { ...p, ...updated, updatedAt: now };
        if (updated.aktif) return { ...p, aktif: false };
        return p;
      })
    );
  };

  const hapusPengumuman = (_id: string) => {
    setPengumumanList((prev) => prev.filter((p) => p._id !== _id));
  };

  const setPengumumanAktif = (_id: string) => {
    const now = new Date().toISOString();
    setPengumumanList((prev) =>
      prev.map((p) => ({ ...p, aktif: p._id === _id, updatedAt: p._id === _id ? now : p.updatedAt }))
    );
  };

  // --- UMKM ---
  const tambahUmkm = (item: CreateDoc<ProdukUMKM>) => {
    const now = new Date().toISOString();
    setUmkmList((prev) => [{ ...item, _id: generateObjectId("umkm"), createdAt: now, updatedAt: now }, ...prev]);
  };

  const editUmkm = (_id: string, updated: UpdateDoc<ProdukUMKM>) => {
    const now = new Date().toISOString();
    setUmkmList((prev) => prev.map((u) => (u._id === _id ? { ...u, ...updated, updatedAt: now } : u)));
  };

  const hapusUmkm = (_id: string) => {
    setUmkmList((prev) => prev.filter((u) => u._id !== _id));
  };

  // --- PRODUK HUKUM ---
  const tambahHukum = (item: CreateDoc<ProdukHukum>) => {
    const now = new Date().toISOString();
    setHukumList((prev) => [{ ...item, _id: generateObjectId("hukum"), createdAt: now, updatedAt: now }, ...prev]);
  };

  const editHukum = (_id: string, updated: UpdateDoc<ProdukHukum>) => {
    const now = new Date().toISOString();
    setHukumList((prev) => prev.map((h) => (h._id === _id ? { ...h, ...updated, updatedAt: now } : h)));
  };

  const hapusHukum = (_id: string) => {
    setHukumList((prev) => prev.filter((h) => h._id !== _id));
  };

  // --- LEMBAGA ---
  const tambahLembaga = (item: Omit<LembagaDesa, "_id" | "createdAt" | "updatedAt" | "slug">) => {
    const now = new Date().toISOString();
    setLembagaList((prev) => [
      ...prev,
      {
        ...item,
        _id: generateObjectId("lembaga"),
        slug: toSlug(item.nama),
        createdAt: now,
        updatedAt: now,
      },
    ]);
  };

  const editLembaga = (_id: string, updated: UpdateDoc<LembagaDesa>) => {
    const now = new Date().toISOString();
    setLembagaList((prev) =>
      prev.map((l) =>
        l._id === _id
          ? { ...l, ...updated, slug: updated.nama ? toSlug(updated.nama) : l.slug, updatedAt: now }
          : l
      )
    );
  };

  const hapusLembaga = (_id: string) => {
    setLembagaList((prev) => prev.filter((l) => l._id !== _id));
  };

  // --- ANGGARAN ---
  const updateAnggaran = (_id: string, nominal: string, desc: string) => {
    const now = new Date().toISOString();
    setAnggaranList((prev) =>
      prev.map((a) => (a._id === _id ? { ...a, nominal, desc, updatedAt: now } : a))
    );
  };

  // --- PENGATURAN TAMPILAN DESA ---
  const updateDesaSettings = (updated: UpdateDoc<DesaSettings>) => {
    const now = new Date().toISOString();
    setDesaSettings((prev) => {
      const next = { ...prev, ...updated, updatedAt: now };
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan jika storage penuh (misal gambar terlalu besar)
      }
      return next;
    });
  };

  const resetDesaSettings = () => {
    setDesaSettings(initialDesaSettings);
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
  };

  const importCsvCollection = (collectionName: string, rows: Record<string, string>[]): number => {
    if (rows.length === 0) return 0;
    const now = new Date().toISOString();

    if (collectionName === "warga") {
      const valid = rows.filter((r) => r.nama && r.nik);
      if (valid.length === 0) return 0;
      setWargaList((prev) => {
        const next = [...prev];
        for (const r of valid) {
          const idx = next.findIndex((w) => w.nik === r.nik);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              nama: r.nama || next[idx].nama,
              noKk: r.noKk || next[idx].noKk,
              alamat: r.alamat || next[idx].alamat,
              rtRw: r.rtRw || next[idx].rtRw,
              dusun: r.dusun || next[idx].dusun,
              noHp: r.noHp || next[idx].noHp,
              updatedAt: now,
            };
          } else {
            next.unshift({
              _id: r._id || generateObjectId("warga"),
              nik: r.nik,
              noKk: r.noKk || r.nik,
              nama: r.nama,
              alamat: r.alamat || "-",
              rtRw: r.rtRw || "RT 01 / RW 01",
              dusun: r.dusun || "Dusun I",
              noHp: r.noHp || "-",
              statusBansos: r.statusBansos || "Tidak Terdaftar (Mandiri)",
              anggotaKeluarga: [
                { nama: r.nama, nik: r.nik, hubungan: "Kepala Keluarga", pekerjaan: "Wiraswasta" },
              ],
              createdAt: now,
              updatedAt: now,
            });
          }
        }
        return next;
      });
      return valid.length;
    }

    if (collectionName === "bansos_warga") {
      let updatedCount = 0;
      setWargaList((prev) =>
        prev.map((w) => {
          const match = rows.find((r) => r.nik === w.nik || r._id === w._id);
          if (match && match.statusBansos) {
            updatedCount++;
            return { ...w, statusBansos: match.statusBansos, updatedAt: now };
          }
          return w;
        })
      );
      return updatedCount || rows.length;
    }

    if (collectionName === "berita_desa") {
      const valid = rows.filter((r) => r.judul);
      if (valid.length === 0) return 0;
      const added: BeritaItem[] = valid.map((r) => ({
        _id: r._id || generateObjectId("berita"),
        slug: r.slug || toSlug(r.judul),
        judul: r.judul,
        kategori: r.kategori || "Pemerintahan",
        penulis: r.penulis || "Admin Pemerintah Desa",
        tanggal: r.tanggal || formatTodayId(),
        ringkasan: r.ringkasan || r.judul,
        isi: [r.ringkasan || r.judul],
        createdAt: now,
        updatedAt: now,
      }));
      setBeritaList((prev) => {
        const existingIds = new Set(prev.map((b) => b._id));
        const fresh = added.filter((a) => !existingIds.has(a._id));
        return [...fresh, ...prev];
      });
      return valid.length;
    }

    if (collectionName === "pengumuman_desa") {
      const valid = rows.filter((r) => r.judul && r.isi);
      if (valid.length === 0) return 0;
      const added: PengumumanItem[] = valid.map((r) => ({
        _id: r._id || generateObjectId("pengumuman"),
        judul: r.judul,
        isi: r.isi,
        tanggal: r.tanggal || formatTodayId(),
        aktif: r.aktif === "Ya" || r.aktif === "true" || r.aktifDiBanner === "Ya",
        createdAt: now,
        updatedAt: now,
      }));
      setPengumumanList((prev) => {
        const existingIds = new Set(prev.map((p) => p._id));
        return [...added.filter((a) => !existingIds.has(a._id)), ...prev];
      });
      return valid.length;
    }

    if (collectionName === "produk_umkm") {
      const valid = rows.filter((r) => r.nama && r.harga);
      if (valid.length === 0) return 0;
      const added: ProdukUMKM[] = valid.map((r) => ({
        _id: r._id || generateObjectId("umkm"),
        nama: r.nama,
        harga: r.harga,
        penjual: r.penjual || "Pelaku UMKM",
        wa: r.wa || desaSettings.noWa,
        kategori: r.kategori || "Kuliner",
        deskripsi: r.deskripsi && r.deskripsi !== "-" ? r.deskripsi : undefined,
        createdAt: now,
        updatedAt: now,
      }));
      setUmkmList((prev) => {
        const existingIds = new Set(prev.map((u) => u._id));
        return [...added.filter((a) => !existingIds.has(a._id)), ...prev];
      });
      return valid.length;
    }

    if (collectionName === "produk_hukum") {
      const valid = rows.filter((r) => r.nomor && r.judul);
      if (valid.length === 0) return 0;
      const added: ProdukHukum[] = valid.map((r) => ({
        _id: r._id || generateObjectId("hukum"),
        kategori: (r.kategori as ProdukHukum["kategori"]) || "Peraturan Desa",
        nomor: r.nomor,
        judul: r.judul,
        tahun: r.tahun || "2026",
        ringkasan: r.ringkasan && r.ringkasan !== "-" ? r.ringkasan : undefined,
        createdAt: now,
        updatedAt: now,
      }));
      setHukumList((prev) => {
        const existingIds = new Set(prev.map((h) => h._id));
        return [...added.filter((a) => !existingIds.has(a._id)), ...prev];
      });
      return valid.length;
    }

    if (collectionName === "lembaga_desa") {
      const valid = rows.filter((r) => r.nama && r.ketua);
      if (valid.length === 0) return 0;
      const added: LembagaDesa[] = valid.map((r) => ({
        _id: r._id || generateObjectId("lembaga"),
        slug: r.slug || toSlug(r.nama),
        nama: r.nama,
        kepanjangan: r.kepanjangan || r.nama,
        ketua: r.ketua,
        sekretaris: r.sekretaris || "-",
        bendahara: r.bendahara || "-",
        jumlahAnggota: Number(r.jumlahAnggota) || 10,
        tahunBerdiri: r.tahunBerdiri || "2020",
        alamatSekretariat: r.alamatSekretariat || "Balai Desa",
        deskripsi: `${r.nama} (${r.kepanjangan || r.nama}) merupakan lembaga mitra desa.`,
        tugasPokok: ["Membantu pelaksanaan program pemberdayaan warga desa"],
        programKerja: ["Rapat koordinasi rutin bersama pemerintah desa"],
        createdAt: now,
        updatedAt: now,
      }));
      setLembagaList((prev) => {
        const existingIds = new Set(prev.map((l) => l._id));
        return [...prev, ...added.filter((a) => !existingIds.has(a._id))];
      });
      return valid.length;
    }

    if (collectionName === "anggaran_desa") {
      setAnggaranList((prev) =>
        prev.map((a) => {
          const match = rows.find((r) => r._id === a._id || r.title === a.title);
          if (match) {
            return {
              ...a,
              nominal: match.nominal || a.nominal,
              desc: match.desc || a.desc,
              updatedAt: now,
            };
          }
          return a;
        })
      );
      return rows.length;
    }

    if (collectionName === "pengajuan_surat") {
      const valid = rows.filter((r) => (r.pemohonNama || r.nama) && r.jenisSurat);
      if (valid.length === 0) return 0;
      const ids = new Set(suratList.map((s) => s._id));
      const tickets = new Set(suratList.map((s) => s.nomorTiket));
      const added: PengajuanSurat[] = [];
      for (const r of valid) {
        const _id = r._id || generateObjectId("surat");
        if (ids.has(_id)) continue;
        const nomorTiket = r.nomorTiket || buatNomorTiket(tickets);
        if (tickets.has(nomorTiket)) continue;
        // Impor loket tidak boleh memberikan persetujuan akhir atas nama Kades.
        const tahap = r.tahap === labelTahap("perbaikan") ? "perbaikan"
          : r.tahap === labelTahap("ditolak") ? "ditolak" : 1;
        const alasan = tahap === 1 ? undefined : r.alasan?.trim();
        if (tahap !== 1 && !alasan) continue;
        ids.add(_id);
        tickets.add(nomorTiket);
        added.push({
          _id,
          nomorTiket,
          pemohon: {
            nama: r.pemohonNama || r.nama,
            nik: r.pemohonNik || r.nik || "-",
          },
          kodeSurat: r.kodeSurat || "SKD",
          jenisSurat: r.jenisSurat,
          kategoriSurat: "Kependudukan",
          keperluan: r.keperluan || "Keperluan Administrasi",
          dataTambahan: { sumber: "Impor CSV" },
          dokumenSyarat: [],
          tanggal: r.tanggal || formatTodayId(),
          tahap,
          riwayatTahap: [{ tahap, label: TAHAP_LABELS[tahap], oleh: "Impor CSV", waktu: now, alasan }],
          createdAt: now,
          updatedAt: now,
        });
      }
      setSuratList((prev) => [...added, ...prev]);
      return added.length;
    }

    if (collectionName === "pengaturan_desa" && rows[0]) {
      const r = rows[0];
      updateDesaSettings({
        namaDesa: r.namaDesa || desaSettings.namaDesa,
        kecamatan: r.kecamatan || desaSettings.kecamatan,
        kabupaten: r.kabupaten || desaSettings.kabupaten,
        noWa: r.noWa || desaSettings.noWa,
        noHotlineDisplay: r.noHotlineDisplay || desaSettings.noHotlineDisplay,
        alamatKantor: r.alamatKantor || desaSettings.alamatKantor,
        namaKades: r.namaKades || desaSettings.namaKades,
        skorIdm: r.skorIdm ? Number(r.skorIdm) : desaSettings.skorIdm,
        skorSdgs: r.skorSdgs ? Number(r.skorSdgs) : desaSettings.skorSdgs,
      });
      return 1;
    }

    return 0;
  };

  const getNoSqlCollections = () => ({
    pengaturan_desa: [desaSettings],
    pengajuan_surat: suratList,
    warga: wargaList,
    berita_desa: beritaList,
    pengumuman_desa: pengumumanList,
    produk_umkm: umkmList,
    produk_hukum: hukumList,
    lembaga_desa: lembagaList,
    anggaran_desa: anggaranList,
  });

  return (
    <DesaDataContext.Provider
      value={{
        suratList,
        beritaList,
        pengumumanList,
        umkmList,
        anggaranList,
        wargaList,
        hukumList,
        lembagaList,
        desaSettings,
        pengumumanText,
        ajukanSuratBaru,
        updateTahapSurat,
        hapusSurat,
        tambahWarga,
        editWarga,
        hapusWarga,
        tambahBerita,
        editBerita,
        hapusBerita,
        tambahPengumuman,
        editPengumuman,
        hapusPengumuman,
        setPengumumanAktif,
        tambahUmkm,
        editUmkm,
        hapusUmkm,
        tambahHukum,
        editHukum,
        hapusHukum,
        tambahLembaga,
        editLembaga,
        hapusLembaga,
        updateAnggaran,
        updateDesaSettings,
        resetDesaSettings,
        importCsvCollection,
        getNoSqlCollections,
      }}
    >
      {children}
    </DesaDataContext.Provider>
  );
};

export const useDesaData = (): DesaDataContextType => {
  const ctx = useContext(DesaDataContext);
  if (!ctx) throw new Error("useDesaData must be used inside DesaDataProvider");
  return ctx;
};
