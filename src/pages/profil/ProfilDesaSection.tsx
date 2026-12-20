import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

export const ProfilDesaSection: React.FC = () => {
  const { desaSettings } = useDesaData();

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg border border-slate-200 space-y-3">
        <h2 className="font-heading text-xl font-bold text-desa-dark">Sejarah Singkat Desa</h2>
        <p className="text-sm text-slate-700 leading-relaxed">{desaSettings.sejarahDesa}</p>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200 space-y-3">
        <h2 className="font-heading text-xl font-bold text-desa-dark">Visi dan Misi</h2>
        <p className="text-sm font-semibold text-desa-blueDeep">"{desaSettings.visiDesa}"</p>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
          {desaSettings.misiDesa.map((misi, idx) => (
            <li key={idx}>{misi}</li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200 space-y-3">
        <h2 className="font-heading text-xl font-bold text-desa-dark">Susunan Perangkat Desa</h2>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div>
            <dt className="text-slate-500">Kepala Desa</dt>
            <dd className="font-semibold text-desa-dark">{desaSettings.namaKades}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Sekretaris Desa</dt>
            <dd className="font-semibold text-desa-dark">Drs. Hendra Gunawan</dd>
          </div>
          <div>
            <dt className="text-slate-500">Kaur Keuangan / Umum / Perencanaan</dt>
            <dd className="font-semibold text-desa-dark">3 Kepala Urusan</dd>
          </div>
          <div>
            <dt className="text-slate-500">Kasi Pelayanan / Pemerintahan / Kesra</dt>
            <dd className="font-semibold text-desa-dark">3 Kepala Seksi</dd>
          </div>
        </dl>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200 space-y-3">
        <h2 className="font-heading text-xl font-bold text-desa-dark">Batas & Pembagian Wilayah</h2>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Sebelah Utara</span>
            <strong className="text-desa-dark">{desaSettings.batasUtara}</strong>
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Sebelah Selatan</span>
            <strong className="text-desa-dark">{desaSettings.batasSelatan}</strong>
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Sebelah Timur</span>
            <strong className="text-desa-dark">{desaSettings.batasTimur}</strong>
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Sebelah Barat</span>
            <strong className="text-desa-dark">{desaSettings.batasBarat}</strong>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          Luas wilayah {desaSettings.luasWilayah}, terbagi dalam {desaSettings.jumlahDusun}, {desaSettings.jumlahRw}, dan {desaSettings.jumlahRt}.
        </p>
      </div>
    </div>
  );
};
