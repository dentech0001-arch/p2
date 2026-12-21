import { Foto } from "../../components/ui/Foto";
import React from "react";
import { Link, useParams } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const DetailBeritaPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { beritaList } = useDesaData();

  const berita = beritaList.find((b) => b._id === id || b.slug === id);

  if (!berita) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-desa-dark">
          Berita Tidak Ditemukan
        </h1>
        <p className="text-sm text-slate-600">
          Artikel berita yang Anda cari mungkin telah dihapus atau tautan tidak valid.
        </p>
        <Link
          to="/berita"
          className="inline-block bg-desa-blue hover:bg-desa-blueDeep text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
        >
          ← Kembali ke Daftar Berita
        </Link>
      </div>
    );
  }

  const fallbackFotos = [
    "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
  ];
  const idx = beritaList.findIndex((b) => b._id === berita._id);
  const coverFoto =
    berita.gambar || fallbackFotos[Math.max(0, idx) % fallbackFotos.length];

  const paragrafIsi =
    berita.isi && berita.isi.length > 0
      ? berita.isi
      : [
          berita.ringkasan,
          "Pemerintah desa terus berkomitmen menyampaikan perkembangan kegiatan pembangunan, pelayanan masyarakat, serta agenda desa secara terbuka agar seluruh warga memperoleh informasi yang akurat.",
        ];

  const beritaLainnya = beritaList.filter((b) => b._id !== berita._id).slice(0, 3);

  const handleSalinTautan = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert("Tautan berita berhasil disalin.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb Navigasi */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-slate-500 mb-6"
      >
        <Link to="/" className="hover:text-desa-blue">
          Beranda
        </Link>
        <span>/</span>
        <Link to="/berita" className="hover:text-desa-blue">
          Berita & Informasi
        </Link>
        <span>/</span>
        <span className="text-desa-dark font-medium truncate max-w-xs sm:max-w-md">
          {berita.judul}
        </span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Utama Artikel (8 kolom) */}
        <article className="lg:col-span-8 bg-desa-white rounded-card border border-slate-200/90 overflow-hidden">
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="bg-desa-blueLight text-desa-blue font-semibold px-2.5 py-1 rounded">
                {berita.kategori}
              </span>
              <span className="text-slate-500">{berita.tanggal}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600">
                Oleh: {berita.penulis || "Admin Pemerintah Desa"}
              </span>
            </div>

            <h1 className="font-heading text-[28px] sm:text-[34px] leading-[1.2] font-bold text-desa-dark">
              {berita.judul}
            </h1>

            <p className="text-[16px] text-slate-600 leading-relaxed border-l-4 border-desa-blue pl-4 bg-desa-canvas py-2.5 pr-3 rounded-r-lg">
              {berita.ringkasan}
            </p>
          </div>

          <figure className="[&:not(:has(img))]:hidden border-y border-slate-200 bg-slate-100">
            <Foto
              src={coverFoto}
              alt={berita.judul}
              className="w-full max-h-[420px] object-cover"
            />
            <figcaption className="px-6 py-2.5 text-xs text-slate-500 bg-desa-white border-t border-slate-100">
              Dokumentasi: {berita.judul} ({berita.tanggal})
            </figcaption>
          </figure>

          <div className="p-6 sm:p-8 space-y-4 text-[16px] text-slate-700 leading-[1.8]">
            {paragrafIsi.map((paragraf, i) => (
              <p key={i}>{paragraf}</p>
            ))}

            {/* Footer Artikel: Bagikan & Kembali */}
            <div className="pt-6 mt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/berita"
                className="text-sm font-medium text-desa-blue hover:underline"
              >
                ← Kembali ke Semua Berita
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSalinTautan}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 text-xs font-medium text-slate-700 transition"
                >
                  Salin Tautan
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    berita.judul + " - " + window.location.href
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-desa-blue hover:bg-desa-blueDeep text-white text-xs font-medium transition"
                >
                  Bagikan ke WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar Berita Lainnya (4 kolom) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-desa-white p-5 rounded-card border border-slate-200/90 space-y-4">
            <h2 className="font-heading text-lg font-bold text-desa-dark">
              Berita Lainnya
            </h2>
            <div className="divide-y divide-slate-100">
              {beritaLainnya.map((item) => (
                <div
                  key={item._id}
                  className="py-3 first:pt-0 last:pb-0 space-y-1"
                >
                  <p className="text-caption text-slate-500">
                    <span className="text-desa-blue font-medium">
                      {item.kategori}
                    </span>{" "}
                    • {item.tanggal}
                  </p>
                  <Link
                    to={`/berita/${item._id}`}
                    className="block font-heading text-sm font-bold text-desa-dark hover:text-desa-blue leading-snug transition"
                  >
                    {item.judul}
                  </Link>
                </div>
              ))}
            </div>
            <Link
              to="/#highlight-desa"
              className="block text-center bg-desa-blueLight hover:bg-blue-100 text-desa-blue hover:text-desa-blueDeep font-semibold py-2 rounded-lg text-xs transition"
            >
              Lihat Pengumuman & Agenda di Beranda →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};