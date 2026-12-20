import React from "react";
import { Link, useParams } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const DetailLembagaPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lembagaList } = useDesaData();

  const lembaga = lembagaList.find((l) => l._id === id || l.slug === id);

  if (!lembaga) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-desa-dark">
          Lembaga Desa Tidak Ditemukan
        </h1>
        <p className="text-sm text-slate-600">
          Profil lembaga desa yang Anda cari tidak tersedia atau telah diperbarui.
        </p>
        <Link
          to="/profil"
          className="inline-block bg-desa-blue hover:bg-desa-blueDeep text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
        >
          ← Kembali ke Profil & Lembaga Desa
        </Link>
      </div>
    );
  }

  const lembagaLainnya = lembagaList.filter((l) => l._id !== lembaga._id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-desa-blue">Beranda</Link>
        <span>/</span>
        <Link to="/profil" className="hover:text-desa-blue">Profil & Lembaga Desa</Link>
        <span>/</span>
        <span className="text-desa-dark font-medium">{lembaga.nama}</span>
      </nav>

      {/* Header Profil Lembaga (Tampilan Saja) */}
      <section className="bg-desa-white rounded-card border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-block bg-desa-blueLight text-desa-blue text-xs font-bold uppercase px-3 py-1 rounded">
            Profil Lembaga Mitra Desa
          </span>
          <span className="text-xs font-medium text-slate-500">
            Berdiri Sejak Tahun {lembaga.tahunBerdiri} • {lembaga.jumlahAnggota} Anggota Aktif
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="font-heading text-[30px] sm:text-[36px] font-bold text-desa-dark leading-tight">
            {lembaga.nama}
          </h1>
          <p className="text-base font-medium text-desa-blueDeep">{lembaga.kepanjangan}</p>
        </div>

        <p className="text-[15px] text-slate-700 leading-relaxed max-w-3xl">
          {lembaga.deskripsi}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-100">
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/80">
            <p className="text-caption font-bold uppercase text-slate-500">Ketua</p>
            <p className="text-sm font-bold text-desa-dark mt-0.5">{lembaga.ketua}</p>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/80">
            <p className="text-caption font-bold uppercase text-slate-500">Sekretaris</p>
            <p className="text-sm font-bold text-desa-dark mt-0.5">{lembaga.sekretaris}</p>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/80">
            <p className="text-caption font-bold uppercase text-slate-500">Bendahara</p>
            <p className="text-sm font-bold text-desa-dark mt-0.5">{lembaga.bendahara}</p>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/80">
            <p className="text-caption font-bold uppercase text-slate-500">Sekretariat</p>
            <p className="text-sm font-semibold text-desa-dark mt-0.5">{lembaga.alamatSekretariat}</p>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3">
            <h2 className="font-heading text-xl font-bold text-desa-dark">
              Tugas Pokok & Fungsi
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {lembaga.tugasPokok.map((tugas, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-desa-blueLight text-desa-blue text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{tugas}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-3">
            <h2 className="font-heading text-xl font-bold text-desa-dark">
              Program Kerja Utama
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {lembaga.programKerja.map((prog, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-desa-blueDeep font-bold mt-0.5">•</span>
                  <span>{prog}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-desa-white p-5 rounded-card border border-slate-200 space-y-4">
          <h2 className="font-heading text-lg font-bold text-desa-dark">
            Lembaga Desa Lainnya
          </h2>
          <div className="divide-y divide-slate-100">
            {lembagaLainnya.map((item) => (
              <Link
                key={item._id}
                to={`/lembaga/${item._id}`}
                className="block py-2.5 first:pt-0 last:pb-0 group"
              >
                <p className="text-sm font-bold text-desa-dark group-hover:text-desa-blue transition">
                  {item.nama}
                </p>
                <p className="text-xs text-slate-500">{item.kepanjangan}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/profil"
            className="block text-center bg-desa-blueLight hover:bg-blue-100 text-desa-blue hover:text-desa-blueDeep font-semibold py-2 rounded-lg text-xs transition"
          >
            ← Semua Profil & Lembaga
          </Link>
        </aside>
      </div>
    </div>
  );
};
