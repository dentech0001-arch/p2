import React from "react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const HighlightInfoBeranda: React.FC = () => {
  const { pengumumanList, hukumList, anggaranList } = useDesaData();

  const aktifPengumuman = pengumumanList.find((p) => p.aktif) || pengumumanList[0];
  const pengumumanLainnya = pengumumanList.filter((p) => p._id !== aktifPengumuman?._id);
  const regulasiTerbaru = hukumList[0];
  const realisasiAnggaran = anggaranList[2] || anggaranList[0];

  const agendaList = [
    {
      tanggal: "28 Nov 2026",
      kegiatan: "Kerja Bakti Saluran Irigasi Dusun II",
      lokasi: "Dusun II Mekarsari • 07.00 WIB",
    },
    {
      tanggal: "05 Des 2026",
      kegiatan: "Penyaluran BLT Dana Desa Tahap IV",
      lokasi: "Balai Desa • 08.30 WIB",
    },
    {
      tanggal: "10 Des 2026",
      kegiatan: "Posyandu Terpadu Balita & Lansia",
      lokasi: "Balai RW 01 – RW 12 • 08.00 WIB",
    },
  ];

  return (
    <section id="highlight-desa" className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-desa-orange">
            Pusat Informasi Warga
          </p>
          <h2 className="font-heading text-2xl font-bold text-desa-dark">
            Pengumuman & Update Penting Desa
          </h2>
        </div>
        <span className="text-xs text-slate-500">
          Diperbarui langsung oleh Pemerintah Desa
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Highlight Pengumuman Resmi (7 kolom) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {aktifPengumuman && (
            <div className="bg-white p-6 rounded-card border border-slate-200 border-l-4 border-l-desa-orange shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-desa-orangeSoft text-desa-orange text-xs font-bold uppercase px-2.5 py-1 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-desa-orange animate-pulse" />
                  Pengumuman Utama
                </span>
                <span className="text-xs text-slate-500">{aktifPengumuman.tanggal}</span>
              </div>

              <h3 className="font-heading text-xl font-bold text-desa-dark leading-snug">
                {aktifPengumuman.judul}
              </h3>

              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {aktifPengumuman.isi}
              </p>
            </div>
          )}

          {pengumumanLainnya.length > 0 && (
            <div className="bg-white p-5 rounded-card border border-slate-200 shadow-xs space-y-3 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Pengumuman Lainnya
              </p>
              <div className="divide-y divide-slate-100">
                {pengumumanLainnya.map((item) => (
                  <div key={item._id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-desa-dark">{item.judul}</h4>
                      <span className="text-[11px] text-slate-400">{item.tanggal}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.isi}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Agenda & Update Penting Terbaru (5 kolom) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white p-5 rounded-card border border-slate-200 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-desa-dark">
                Agenda Kegiatan Terdekat
              </h3>
              <span className="text-[11px] font-semibold bg-desa-blueLight text-desa-blue px-2 py-0.5 rounded">
                {agendaList.length} Agenda
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {agendaList.map((ag) => (
                <div key={ag.kegiatan} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3">
                  <span className="bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded shrink-0">
                    {ag.tanggal}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-desa-dark leading-snug">
                      {ag.kegiatan}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{ag.lokasi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-desa-blueLight/70 p-5 rounded-card border border-desa-blueSky space-y-3 flex-1 flex flex-col justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-desa-blue">
              Update Regulasi & Realisasi
            </p>

            <div className="space-y-2.5">
              {regulasiTerbaru && (
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-desa-orange">{regulasiTerbaru.kategori}</span>
                    <Link to="/layanan" className="text-desa-blue font-semibold hover:underline">
                      Lihat JDIH →
                    </Link>
                  </div>
                  <p className="text-xs font-bold text-desa-dark">
                    {regulasiTerbaru.nomor} — {regulasiTerbaru.judul}
                  </p>
                </div>
              )}

              {realisasiAnggaran && (
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-emerald-700">{realisasiAnggaran.title}</span>
                    <Link to="/data" className="text-desa-blue font-semibold hover:underline">
                      Detail APBDes →
                    </Link>
                  </div>
                  <p className="text-sm font-extrabold text-desa-dark">
                    {realisasiAnggaran.nominal}{" "}
                    <span className="text-xs font-normal text-slate-500">({realisasiAnggaran.desc})</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
