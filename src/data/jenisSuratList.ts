export interface FieldTambahanSurat {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "date" | "number" | "textarea";
  required?: boolean;
}

export interface JenisSuratOption {
  kode: string;
  nama: string;
  kategori: "Kependudukan" | "Usaha & Ekonomi" | "Sosial & Kesejahteraan" | "Pertanahan & Umum";
  syarat: string[];
  fieldTambahan: FieldTambahanSurat[];
}

export const DAFTAR_JENIS_SURAT_DESA: JenisSuratOption[] = [
  // Kependudukan & Catatan Sipil
  {
    kode: "SKD",
    nama: "Surat Keterangan Domisili Tempat Tinggal",
    kategori: "Kependudukan",
    syarat: ["Foto KTP", "Foto KK", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "alamatDomisili", label: "Alamat Domisili Saat Ini", placeholder: "Jl. Melati No. 14, RT 03/RW 05", required: true },
      { key: "lamaTinggal", label: "Lama Tinggal", placeholder: "Contoh: 5 Tahun / Sejak Lahir", required: true },
    ],
  },
  {
    kode: "SKDU",
    nama: "Surat Keterangan Domisili Usaha / Lembaga",
    kategori: "Kependudukan",
    syarat: ["Foto KTP Penanggung Jawab", "Foto Akta Pendirian / Bukti Tempat", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "namaUsaha", label: "Nama Usaha / Lembaga", placeholder: "Contoh: CV Maju Bersama", required: true },
      { key: "alamatUsaha", label: "Alamat Lokasi Usaha / Lembaga", placeholder: "Alamat lengkap lokasi usaha", required: true },
      { key: "penanggungJawab", label: "Nama Penanggung Jawab", placeholder: "Sesuai KTP", required: true },
    ],
  },
  {
    kode: "SP-KTP",
    nama: "Surat Pengantar Pembuatan / Perpanjangan e-KTP",
    kategori: "Kependudukan",
    syarat: ["Foto KK", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "jenisPermohonanKtp", label: "Jenis Permohonan e-KTP", placeholder: "Baru / Perpanjangan / Hilang / Rusak", required: true },
    ],
  },
  {
    kode: "SP-KK",
    nama: "Surat Pengantar Pembuatan / Perubahan Kartu Keluarga (KK)",
    kategori: "Kependudukan",
    syarat: ["Foto KK Lama / Buku Nikah", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "alasanPerubahanKk", label: "Alasan Pembuatan / Perubahan KK", placeholder: "Penambahan anggota / Pisah KK / Perubahan data", required: true },
    ],
  },
  {
    kode: "SKPWNI",
    nama: "Surat Keterangan Pindah Datang / Pindah Keluar (SKPWNI)",
    kategori: "Kependudukan",
    syarat: ["Foto KTP & KK Asli", "Alamat Tujuan Lengkap", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "alamatTujuan", label: "Alamat Tujuan Pindah Lengkap", placeholder: "Desa/Kel, Kecamatan, Kab/Kota, Provinsi", required: true },
      { key: "alasanPindah", label: "Alasan Pindah", placeholder: "Pekerjaan / Keluarga / Pendidikan", required: true },
      { key: "jumlahPengikut", label: "Jumlah Anggota Keluarga yang Pindah", placeholder: "Contoh: 3 Orang", type: "number", required: true },
    ],
  },
  {
    kode: "SKL",
    nama: "Surat Keterangan Kelahiran (Pengantar Akta Lahir)",
    kategori: "Kependudukan",
    syarat: ["Foto Surat Keterangan Lahir Bidan/RS", "Foto KTP & KK Orang Tua", "Foto Buku Nikah"],
    fieldTambahan: [
      { key: "namaAnak", label: "Nama Lengkap Bayi / Anak", placeholder: "Nama sesuai rencana Akta", required: true },
      { key: "tanggalLahirAnak", label: "Tanggal Lahir Anak", placeholder: "", type: "date", required: true },
      { key: "tempatLahirAnak", label: "Tempat Lahir (RS / Bidan / Rumah)", placeholder: "RSUD / Puskesmas / Klinik", required: true },
      { key: "namaOrangTua", label: "Nama Ayah & Ibu Kandung", placeholder: "Ayah: ... / Ibu: ...", required: true },
    ],
  },
  {
    kode: "SKK",
    nama: "Surat Keterangan Kematian",
    kategori: "Kependudukan",
    syarat: ["Foto Surat Keterangan Dokter/RS", "Foto KTP & KK Almarhum", "Foto KTP Pelapor"],
    fieldTambahan: [
      { key: "namaAlmarhum", label: "Nama Lengkap Almarhum / Almarhumah", placeholder: "Sesuai KTP", required: true },
      { key: "tanggalWafat", label: "Tanggal Meninggal Dunia", placeholder: "", type: "date", required: true },
      { key: "lokasiWafat", label: "Tempat & Penyebab Meninggal", placeholder: "RSUD / Rumah - Sakit / Usia lanjut", required: true },
    ],
  },
  {
    kode: "SP-N1N4",
    nama: "Surat Pengantar Nikah (Model N1, N2, N4)",
    kategori: "Kependudukan",
    syarat: ["Foto KTP & KK Calon", "Foto Akta Kelahiran & Ijazah", "Pas Foto 2x3 & 4x6 Latar Biru"],
    fieldTambahan: [
      { key: "namaCalonPasangan", label: "Nama Calon Pasangan", placeholder: "Nama lengkap calon suami/istri", required: true },
      { key: "nikCalonPasangan", label: "NIK Calon Pasangan", placeholder: "16 digit NIK calon", required: true },
      { key: "rencanaTanggalNikah", label: "Rencana Tanggal Akad Nikah", placeholder: "", type: "date", required: true },
    ],
  },
  {
    kode: "SKBM",
    nama: "Surat Keterangan Belum Menikah",
    kategori: "Kependudukan",
    syarat: ["Foto KTP", "Foto KK", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "instansiTujuan", label: "Instansi / Keperluan Pengajuan", placeholder: "Contoh: Persyaratan CPNS / Perusahaan / KUA", required: true },
    ],
  },
  {
    kode: "SKJD",
    nama: "Surat Keterangan Janda / Duda",
    kategori: "Kependudukan",
    syarat: ["Foto KTP & KK", "Foto Akta Cerai / Surat Kematian Pasangan"],
    fieldTambahan: [
      { key: "statusDasar", label: "Dasar Status (Cerai Hidup / Cerai Mati)", placeholder: "Nomor Akta Cerai atau Tanggal Wafat Pasangan", required: true },
    ],
  },

  // Usaha & Ekonomi
  {
    kode: "SKU",
    nama: "Surat Keterangan Usaha (SKU / Pengantar KUR Bank)",
    kategori: "Usaha & Ekonomi",
    syarat: ["Foto KTP", "Foto KK", "Foto Tempat Usaha"],
    fieldTambahan: [
      { key: "namaUsaha", label: "Nama Usaha / Toko", placeholder: "Contoh: Warung Sembako Berkah", required: true },
      { key: "bidangUsaha", label: "Bidang / Jenis Usaha", placeholder: "Perdagangan / Kuliner / Pertanian / Jasa", required: true },
      { key: "lokasiUsaha", label: "Alamat Tempat Usaha", placeholder: "Dusun / RT / RW tempat usaha berjalan", required: true },
    ],
  },
  {
    kode: "SKP",
    nama: "Surat Keterangan Penghasilan Orang Tua",
    kategori: "Usaha & Ekonomi",
    syarat: ["Foto KTP & KK", "Foto Slip Gaji / Pernyataan Penghasilan"],
    fieldTambahan: [
      { key: "pekerjaanOrtu", label: "Pekerjaan Orang Tua", placeholder: "Petani / Buruh / Pedagang / Karyawan", required: true },
      { key: "nominalPenghasilan", label: "Rata-rata Penghasilan per Bulan (Rp)", placeholder: "Contoh: Rp 2.500.000", required: true },
      { key: "namaAnak", label: "Nama Anak / Penerima Manfaat", placeholder: "Untuk keperluan beasiswa / KIP / daftar ulang", required: true },
    ],
  },
  {
    kode: "SKTM-U",
    nama: "Surat Keterangan Tidak Mampu (Pengajuan Modal / Keringanan)",
    kategori: "Usaha & Ekonomi",
    syarat: ["Foto KTP & KK", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "tujuanKeringanan", label: "Instansi Penerima SKTM", placeholder: "Contoh: Dinas Sosial / Lembaga Pembiayaan", required: true },
    ],
  },

  // Sosial, Pendidikan & Kepolisian
  {
    kode: "SP-SKCK",
    nama: "Surat Pengantar Catatan Kepolisian (SKCK)",
    kategori: "Sosial & Kesejahteraan",
    syarat: ["Foto KTP", "Foto KK", "Foto Akte Lahir / Ijazah"],
    fieldTambahan: [
      { key: "polsekTujuan", label: "Polsek / Polres Tujuan", placeholder: "Contoh: Polsek Mandiri / Polres Nusantara", required: true },
      { key: "keperluanSkck", label: "Tujuan Pembuatan SKCK", placeholder: "Melamar pekerjaan / Pemberkasan PPPK / CPNS", required: true },
    ],
  },
  {
    kode: "SKTM-S",
    nama: "Surat Keterangan Tidak Mampu (Sekolah / Beasiswa KIP)",
    kategori: "Sosial & Kesejahteraan",
    syarat: ["Foto KTP Orang Tua & KK", "Foto Kartu Pelajar / Surat Sekolah"],
    fieldTambahan: [
      { key: "namaSiswa", label: "Nama Siswa / Mahasiswa", placeholder: "Nama lengkap peserta didik", required: true },
      { key: "namaSekolah", label: "Nama Sekolah / Perguruan Tinggi", placeholder: "Contoh: SMAN 1 / Universitas Nusantara", required: true },
      { key: "nisnNim", label: "NISN / NIM", placeholder: "Nomor induk siswa/mahasiswa", required: true },
    ],
  },
  {
    kode: "SKTM-K",
    nama: "Surat Keterangan Tidak Mampu (Kesehatan / BPJS PBI)",
    kategori: "Sosial & Kesejahteraan",
    syarat: ["Foto KTP & KK", "Foto Surat Rujukan Puskesmas/RS"],
    fieldTambahan: [
      { key: "namaPasien", label: "Nama Pasien", placeholder: "Sesuai KTP/KK", required: true },
      { key: "faskesTujuan", label: "Rumah Sakit / Puskesmas Tujuan", placeholder: "Nama RS / Puskesmas", required: true },
    ],
  },
  {
    kode: "SKKB",
    nama: "Surat Keterangan Kelakuan Baik",
    kategori: "Sosial & Kesejahteraan",
    syarat: ["Foto KTP & KK", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "instansiTujuan", label: "Ditujukan Kepada Instansi", placeholder: "Perusahaan / Sekolah / Lembaga", required: true },
    ],
  },
  {
    kode: "SKB",
    nama: "Surat Keterangan Beda Nama / Identitas",
    kategori: "Sosial & Kesejahteraan",
    syarat: ["Foto KTP, KK, dan Dokumen yang Berbeda"],
    fieldTambahan: [
      { key: "dokumenBerbeda", label: "Jenis Dokumen yang Berbeda", placeholder: "Contoh: Ijazah SD / Buku Tabungan / Akta Lahir", required: true },
      { key: "penulisanSalah", label: "Data Tertulis di Dokumen Lain", placeholder: "Contoh: Budi Santosa (di KTP: Budi Santoso)", required: true },
    ],
  },

  // Pertanahan & Umum
  {
    kode: "SKT",
    nama: "Surat Keterangan Riwayat Tanah / Sporadik",
    kategori: "Pertanahan & Umum",
    syarat: ["Foto KTP & KK", "Foto Bukti Kepemilikan / SPPT PBB Terbaru"],
    fieldTambahan: [
      { key: "nomorSppt", label: "Nomor Objek Pajak (NOP) / SPPT PBB", placeholder: "Contoh: 32.04.xxx.xxx.xxx-xxxx.0", required: true },
      { key: "luasTanah", label: "Luas Bidang Tanah (m²)", placeholder: "Contoh: 250 m²", required: true },
      { key: "lokasiTanah", label: "Letak / Batas Tanah", placeholder: "Blok / Dusun serta batas utara, timur, selatan, barat", type: "textarea", required: true },
    ],
  },
  {
    kode: "SKAW",
    nama: "Surat Keterangan Ahli Waris",
    kategori: "Pertanahan & Umum",
    syarat: ["Foto Surat Kematian Pewaris", "Foto KTP & KK Seluruh Ahli Waris", "Foto KTP Saksi 2 Orang"],
    fieldTambahan: [
      { key: "namaPewaris", label: "Nama Lengkap Pewaris (Almarhum/ah)", placeholder: "Sesuai dokumen kependudukan", required: true },
      { key: "daftarAhliWaris", label: "Daftar Nama Ahli Waris & Hubungan", placeholder: "1. Siti (Istri), 2. Rizky (Anak)...", type: "textarea", required: true },
      { key: "namaSaksi", label: "Nama 2 Orang Saksi", placeholder: "Saksi 1 & Saksi 2", required: true },
    ],
  },
  {
    kode: "SKIK",
    nama: "Surat Pengantar Izin Keramaian / Hajatan",
    kategori: "Pertanahan & Umum",
    syarat: ["Foto KTP Penanggung Jawab", "Surat Pengantar RT/RW (Opsional)"],
    fieldTambahan: [
      { key: "jenisAcara", label: "Jenis Acara / Kegiatan", placeholder: "Resepsi Pernikahan / Khitanan / Pengajian / Lomba", required: true },
      { key: "tanggalAcara", label: "Tanggal Pelaksanaan Acara", placeholder: "", type: "date", required: true },
      { key: "lokasiAcara", label: "Lokasi Acara", placeholder: "Alamat / Lapangan / Balai RW", required: true },
    ],
  },
  {
    kode: "SKH",
    nama: "Surat Keterangan Kehilangan (Pengantar Polsek)",
    kategori: "Pertanahan & Umum",
    syarat: ["Foto KTP & KK", "Rincian Barang/Dokumen Hilang"],
    fieldTambahan: [
      { key: "barangHilang", label: "Barang / Dokumen yang Hilang", placeholder: "Contoh: KTP / ATM / STNK / Sertifikat", required: true },
      { key: "kronologiHilang", label: "Perkiraan Waktu & Lokasi Kehilangan", placeholder: "Hari, tanggal, dan lokasi perkiraan hilang", type: "textarea", required: true },
    ],
  },
];
