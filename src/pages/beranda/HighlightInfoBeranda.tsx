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

  const notices = aktifPengumuman ? [aktifPengumuman, ...pengumumanLainnya] : [];

  return (
    <section id="highlight-desa" className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-16">
        <div>
          <h2 className="section-title">Pengumuman</h2>
          {notices.length === 0 && <p className="text-slate-500 py-5">Belum ada pengumuman.</p>}
          {notices.map(item => (
            <article key={item._id} className="py-5 border-t border-slate-200 space-y-1.5">
              <p className="text-sm text-slate-500">{item.tanggal}</p>
              <h3 className="text-lg font-bold leading-snug">{item.judul}</h3>
              <p className="text-slate-700 leading-relaxed">{item.isi}</p>
            </article>
          ))}
        </div>
        <div>
          <h2 className="section-title">Agenda desa</h2>
          {agendaList.map(ag => {
            const [day, month, year] = ag.tanggal.split(" ");
            return (
              <div key={ag.kegiatan} className="py-5 flex items-center gap-4 border-t border-slate-200">
                <p className="text-center shrink-0 leading-none font-semibold text-desa-blue">
                  <span className="block text-2xl leading-tight">{day}</span>
                  <span className="text-xs uppercase">{month} {year}</span>
                </p>
                <div>
                  <h3 className="font-semibold">{ag.kegiatan}</h3>
                  <p className="text-sm text-slate-500 mt-1">{ag.lokasi}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 grid md:grid-cols-2 gap-6 p-5 bg-desa-blueLight text-sm">
        {regulasiTerbaru && (
          <Link to="/layanan" className="hover:underline">
            <strong className="block text-desa-blue mb-1">{regulasiTerbaru.kategori} →</strong>
            {regulasiTerbaru.nomor} — {regulasiTerbaru.judul}
          </Link>
        )}
        {realisasiAnggaran && (
          <Link to="/data" className="hover:underline">
            <strong className="block text-desa-blue mb-1">{realisasiAnggaran.title} →</strong>
            {realisasiAnggaran.nominal} ({realisasiAnggaran.desc})
          </Link>
        )}
      </div>
    </section>
  );
};
