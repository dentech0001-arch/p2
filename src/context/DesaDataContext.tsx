import React, { createContext, useContext, useState } from "react";
import {
  PengajuanSurat,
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
  ajukanSuratBaru: (item: AjukanSuratInput) => void;
  updateTahapSurat: (_id: string, nextTahap: 1 | 2 | 3 | 4, oleh?: string) => void;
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

  // NoSQL Snapshot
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

const TAHAP_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: "Diajukan Warga",
  2: "Diverifikasi Petugas",
  3: "Diproses Kepala Desa",
  4: "Selesai / Siap Diambil",
};

export const DesaDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [suratList, setSuratList] = useState<PengajuanSurat[]>(initialRiwayatSurat);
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
      nomorTiket: `SRT-2026-${Math.floor(100 + Math.random() * 900)}`,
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
  };

  const updateTahapSurat = (_id: string, nextTahap: 1 | 2 | 3 | 4, oleh = "Petugas Desa") => {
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
                { tahap: nextTahap, label: TAHAP_LABELS[nextTahap], oleh, waktu: now },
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
