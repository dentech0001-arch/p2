import React from "react";
import { useAuth } from "../../../context/AuthContext";
import { useDesaData } from "../../../context/DesaDataContext";
import { CmsMenuKey, StaffRole } from "../../../types/desa";
import { STAFF_ROLE_CONFIG } from "../../../config/staffRoles";
import { exportFullNoSqlDatabase, exportToCsv, exportToNoSqlJson } from "../../../utils/exportData";

export const ExportDataView: React.FC = () => {
  const { session } = useAuth();
  const role: StaffRole = session?.staff?.role || "sekdes";
  const {
    suratList,
    wargaList,
    beritaList,
    pengumumanList,
    umkmList,
    hukumList,
    lembagaList,
    anggaranList,
    desaSettings,
    getNoSqlCollections,
  } = useDesaData();

  const permissions = STAFF_ROLE_CONFIG[role].permissions;
  const canAccess = (menu: CmsMenuKey) => permissions.includes(menu);

  const items: {
    menuKey: CmsMenuKey;
    collection: string;
    label: string;
    docs: unknown[];
    csvRows: Record<string, unknown>[];
  }[] = [
    {
      menuKey: "tampilan",
      collection: "pengaturan_desa",
      label: "Pengaturan Tampilan & Identitas Desa",
      docs: [desaSettings],
      csvRows: [
        {
          _id: desaSettings._id,
          namaDesa: desaSettings.namaDesa,
          kecamatan: desaSettings.kecamatan,
          kabupaten: desaSettings.kabupaten,
          noWa: desaSettings.noWa,
          alamatKantor: desaSettings.alamatKantor,
          namaKades: desaSettings.namaKades,
        },
      ],
    },
    {
      menuKey: "surat",
      collection: "pengajuan_surat",
      label: "Pengajuan Surat Warga",
      docs: suratList,
      csvRows: suratList.map((s) => ({
        _id: s._id,
        nomorTiket: s.nomorTiket,
        pemohonNama: s.pemohon.nama,
        pemohonNik: s.pemohon.nik,
        kodeSurat: s.kodeSurat,
        jenisSurat: s.jenisSurat,
        keperluan: s.keperluan,
        tahap: s.tahap,
        tanggal: s.tanggal,
      })),
    },
    {
      menuKey: "penduduk",
      collection: "warga",
      label: "Data Penduduk",
      docs: wargaList,
      csvRows: wargaList.map((w) => ({
        _id: w._id,
        nik: w.nik,
        noKk: w.noKk,
        nama: w.nama,
        alamat: w.alamat,
        rtRw: w.rtRw,
        dusun: w.dusun,
        noHp: w.noHp,
      })),
    },
    {
      menuKey: "bansos",
      collection: "bansos_warga",
      label: "Data Bantuan Sosial (Bansos)",
      docs: wargaList.map((w) => ({
        _id: w._id,
        nik: w.nik,
        nama: w.nama,
        dusun: w.dusun,
        statusBansos: w.statusBansos,
        updatedAt: w.updatedAt,
      })),
      csvRows: wargaList.map((w) => ({
        _id: w._id,
        nik: w.nik,
        nama: w.nama,
        dusun: w.dusun,
        statusBansos: w.statusBansos,
      })),
    },
    {
      menuKey: "berita",
      collection: "berita_desa",
      label: "Berita Desa",
      docs: beritaList,
      csvRows: beritaList.map((b) => ({
        _id: b._id,
        slug: b.slug,
        judul: b.judul,
        kategori: b.kategori,
        penulis: b.penulis || "-",
        tanggal: b.tanggal,
        ringkasan: b.ringkasan,
      })),
    },
    {
      menuKey: "pengumuman",
      collection: "pengumuman_desa",
      label: "Pengumuman Resmi",
      docs: pengumumanList,
      csvRows: pengumumanList.map((p) => ({
        _id: p._id,
        judul: p.judul,
        isi: p.isi,
        tanggal: p.tanggal,
        aktif: p.aktif,
      })),
    },
    {
      menuKey: "umkm",
      collection: "produk_umkm",
      label: "Lapak UMKM Desa",
      docs: umkmList,
      csvRows: umkmList.map((u) => ({
        _id: u._id,
        nama: u.nama,
        kategori: u.kategori,
        harga: u.harga,
        penjual: u.penjual,
        wa: u.wa,
      })),
    },
    {
      menuKey: "hukum",
      collection: "produk_hukum",
      label: "Produk Hukum (JDIH)",
      docs: hukumList,
      csvRows: hukumList.map((h) => ({
        _id: h._id,
        kategori: h.kategori,
        nomor: h.nomor,
        judul: h.judul,
        tahun: h.tahun,
      })),
    },
    {
      menuKey: "lembaga",
      collection: "lembaga_desa",
      label: "Lembaga Desa",
      docs: lembagaList,
      csvRows: lembagaList.map((l) => ({
        _id: l._id,
        slug: l.slug,
        nama: l.nama,
        kepanjangan: l.kepanjangan,
        ketua: l.ketua,
        jumlahAnggota: l.jumlahAnggota,
      })),
    },
    {
      menuKey: "anggaran",
      collection: "anggaran_desa",
      label: "Transparansi APBDes",
      docs: anggaranList,
      csvRows: anggaranList.map((a) => ({
        _id: a._id,
        tahun: a.tahun,
        title: a.title,
        nominal: a.nominal,
        desc: a.desc,
      })),
    },
  ];

  const allowedItems = items.filter((i) => canAccess(i.menuKey));

  const handleExportAllowedBundle = () => {
    const allCollections = getNoSqlCollections();
    const scoped: Record<string, unknown[]> = {};
    for (const item of allowedItems) {
      scoped[item.collection] = allCollections[item.collection] || item.docs;
    }
    exportFullNoSqlDatabase(scoped);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-base text-desa-dark">
            Ekspor Data ({STAFF_ROLE_CONFIG[role].label})
          </h3>
          <p className="text-xs text-slate-500">
            Format JSON NoSQL (siap impor MongoDB/Firestore) atau CSV.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportAllowedBundle}
          className="bg-desa-blue hover:bg-desa-blueDeep text-white px-4 py-2 rounded-md text-xs font-semibold transition"
        >
          Unduh Semua Koleksi (JSON NoSQL)
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
        {allowedItems.map((item) => (
          <div
            key={item.collection}
            className="p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p className="text-sm font-semibold text-desa-dark">{item.label}</p>
              <p className="text-xs font-mono text-slate-500">
                {item.collection} ({item.docs.length} dokumen)
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportToCsv(item.collection, item.csvRows)}
                className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition"
              >
                CSV
              </button>
              <button
                type="button"
                onClick={() => exportToNoSqlJson(item.collection, item.docs)}
                className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-md text-xs font-semibold transition"
              >
                JSON NoSQL
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
