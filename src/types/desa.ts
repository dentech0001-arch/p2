export type UserRole =
  | "warga"
  | "admin_it"
  | "kades"
  | "sekdes"
  | "kaur_keuangan"
  | "kaur_umum"
  | "kaur_perencanaan"
  | "kasi_pelayanan"
  | "kasi_pemerintahan"
  | "kasi_kesejahteraan";

export type StaffRole = Exclude<UserRole, "warga">;

export type CmsMenuKey =
  | "profil"
  | "tampilan"
  | "surat"
  | "penduduk"
  | "bansos"
  | "berita"
  | "pengumuman"
  | "umkm"
  | "hukum"
  | "lembaga"
  | "anggaran";

/** Metadata dasar dokumen NoSQL (MongoDB / Firestore style) */
export interface NoSqlDocument {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnggotaKeluarga {
  nama: string;
  nik: string;
  hubungan: string;
  pekerjaan: string;
}

export interface WargaProfile extends NoSqlDocument {
  nik: string;
  noKk: string;
  nama: string;
  alamat: string;
  rtRw: string;
  dusun: string;
  noHp: string;
  statusBansos: string;
  anggotaKeluarga: AnggotaKeluarga[];
}

export interface StaffProfile extends NoSqlDocument {
  username: string;
  nama: string;
  jabatan: string;
  nip: string;
  role: StaffRole;
  loginPath: string;
  permissions: CmsMenuKey[];
}

export interface AuthSession {
  role: UserRole;
  warga?: WargaProfile;
  staff?: StaffProfile;
}

export interface LembagaDesa extends NoSqlDocument {
  slug: string;
  nama: string;
  kepanjangan: string;
  ketua: string;
  sekretaris: string;
  bendahara: string;
  jumlahAnggota: number;
  tahunBerdiri: string;
  alamatSekretariat: string;
  deskripsi: string;
  tugasPokok: string[];
  programKerja: string[];
}

export interface DokumenSyaratSurat {
  namaSyarat: string;
  namaFile: string;
  terpenuhi: boolean;
}

export type TahapSurat = 1 | 2 | 3 | 4 | "perbaikan" | "ditolak";

export interface RiwayatTahapSurat {
  alasan?: string;
  tahap: TahapSurat;
  label: string;
  oleh: string;
  waktu: string;
}

export interface PengajuanSurat extends NoSqlDocument {
  nomorTiket: string;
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
  tanggal: string;
  tahap: TahapSurat;
  riwayatTahap: RiwayatTahapSurat[];
}

export interface ProdukUMKM extends NoSqlDocument {
  gambar?: string;
  nama: string;
  harga: string;
  penjual: string;
  wa: string;
  kategori: string;
  deskripsi?: string;
}

export interface ProdukHukum extends NoSqlDocument {
  kategori: "Peraturan Desa" | "Peraturan Kepala Desa" | "Keputusan Kepala Desa";
  nomor: string;
  judul: string;
  tahun: string;
  ringkasan?: string;
}

export interface BeritaItem extends NoSqlDocument {
  slug: string;
  judul: string;
  tanggal: string;
  ringkasan: string;
  kategori: string;
  gambar?: string;
  penulis?: string;
  isi?: string[];
}

export interface PengumumanItem extends NoSqlDocument {
  judul: string;
  isi: string;
  tanggal: string;
  aktif: boolean;
}

export interface AnggaranItem extends NoSqlDocument {
  title: string;
  nominal: string;
  desc: string;
  tahun: string;
}

export interface DesaSettings extends NoSqlDocument {
  namaDesa: string;
  kecamatan: string;
  kabupaten: string;
  tagline: string;
  logoUrl: string;
  alamatKantor: string;
  deskripsiKantor: string;
  noWa: string;
  noHotlineDisplay: string;
  jamPelayanan: string;
  jamJumat: string;
  heroJudul: string;
  heroSubjudul: string;
  heroFotoUrl: string;
  jumlahDusun: string;
  jumlahRw: string;
  jumlahRt: string;
  namaKades: string;
  fotoKadesUrl: string;
  sambutanKades: string;
  sejarahDesa: string;
  visiDesa: string;
  misiDesa: string[];
  luasWilayah: string;
  batasUtara: string;
  batasSelatan: string;
  batasTimur: string;
  batasBarat: string;
  skorIdm: number;
  statusIdm: string;
  skorSdgs: number;
  jumlahPendudukDasar: number;
  jumlahKkDasar: number;
}
