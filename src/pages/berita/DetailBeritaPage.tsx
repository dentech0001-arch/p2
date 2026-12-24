import { Foto } from "../../components/ui/Foto";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const DetailBeritaPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { beritaList } = useDesaData();

  const [copyMessage, setCopyMessage] = useState("");
  useEffect(() => setCopyMessage(""), [id]);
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

  const paragrafIsi = berita.isi?.length ? berita.isi : [];
  const beritaLainnya = beritaList.filter((b) => b._id !== berita._id).slice(0, 3);

  const handleSalinTautan = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyMessage("Tautan tersalin.");
    } catch {
      setCopyMessage("Salin tautan dari bilah alamat browser.");
    }
  };

  return (
    <div className="page-width py-8">
      {/* Breadcrumb Navigasi */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-6"
      >
        <Link to="/" className="hover:text-desa-blue">
          Beranda
        </Link>
        <span>/</span>
        <Link to="/berita" className="hover:text-desa-blue">
          Berita & Informasi
        </Link>
        <span className="hidden sm:block">/</span>
        <span className="hidden sm:block text-desa-dark font-medium max-w-full truncate">
          {berita.judul}
        </span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Utama Artikel (8 kolom) */}
        <article className="lg:col-span-8 min-w-0 bg-white border-t-[3px] border-desa-blueDeep [overflow-wrap:anywhere]">
          <div className="px-4 sm:px-9 py-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="bg-desa-blueLight text-desa-blue font-semibold px-2.5 py-1 rounded">
                {berita.kategori}
              </span>
              <span className="text-slate-500">{berita.tanggal}</span>
              <span className="text-slate-600">
                Oleh {berita.penulis || "Admin Pemerintah Desa"}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-[2.7rem] leading-[1.12] text-balance font-semibold">
              {berita.judul}
            </h1>

            <p className="text-[17px] sm:text-lg text-slate-600 leading-relaxed">
              {berita.ringkasan}
            </p>
          </div>

          {berita.gambar && (
            <figure className="[&:not(:has(img))]:hidden">
              <Foto src={berita.gambar} alt={berita.judul} className="w-full max-h-[420px] object-cover" />
              {berita.gambar.startsWith("/ilustrasi/") && (
                <figcaption className="px-4 sm:px-9 pt-3 text-sm text-slate-500">Ilustrasi kegiatan desa</figcaption>
              )}
            </figure>
          )}

          <div className="p-4 sm:p-9 space-y-5 text-[17px] text-slate-700 leading-[1.8]">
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

              <div className="flex flex-wrap items-center gap-2">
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
            <p role="status" className="text-sm text-desa-blueDeep">{copyMessage}</p>
          </div>
        </article>

        {/* Sidebar Berita Lainnya (4 kolom) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border-t-2 border-desa-dark py-5 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-desa-dark">
              Berita Lainnya
            </h2>
            <div className="divide-y divide-slate-100">
              {beritaLainnya.map((item) => (
                <div
                  key={item._id}
                  className="py-3 first:pt-0 last:pb-0 space-y-1"
                >
                  <p className="text-sm text-slate-500">
                    <span className="text-desa-blue font-medium">
                      {item.kategori}
                    </span>{" "}
                    • {item.tanggal}
                  </p>
                  <Link
                    to={`/berita/${item._id}`}
                    className="block font-heading text-base font-semibold text-desa-dark hover:text-desa-blue leading-snug transition"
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