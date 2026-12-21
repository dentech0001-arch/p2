# Website Desa Digital

Prototipe statis portal desa dengan React, TypeScript, dan Vite. Akun serta data yang ditampilkan merupakan contoh. Pengajuan surat tersimpan di `sessionStorage` selama sesi tab browser. Gunakan tab yang sama untuk mencoba alur warga dan petugas. Prototipe ini belum terhubung ke basis data.

## Akses

| Pengguna | Masuk | Halaman utama |
| --- | --- | --- |
| Warga | `/login` | `/portal` |
| Perangkat desa, termasuk kepala desa | `/admin` | `/admin/dashboard` |

Dasbor menampilkan modul sesuai peran. Petugas layanan dapat memilih antrean surat atau membuka satu pengajuan melalui nomor tiket. Informasi akun tersedia di **Profil Saya** pada `/admin/dashboard/profil`.

## Dasbor kepala desa

[Versi HP](docs/dasbor-hp.png) · [Versi desktop](docs/dasbor-desktop.png)

![Dasbor kepala desa dengan antrean surat dan pengajuan terbaru](docs/dasbor-desktop.png)

## Menjalankan proyek

Jalankan dari direktori utama repositori.

```bash
npm ci
npm run dev
```

Jalankan `npm run build` untuk memeriksa TypeScript dan memperbarui hasil build di `dist/`.
