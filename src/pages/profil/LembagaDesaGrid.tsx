import React from "react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const LembagaDesaGrid: React.FC = () => {
  const { lembagaList } = useDesaData();

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {lembagaList.map((item) => (
        <Link
          key={item._id}
          to={`/lembaga/${item._id}`}
          className="group bg-desa-white p-6 rounded-card border border-slate-200 hover:border-desa-blue hover:shadow-sm transition flex flex-col justify-between space-y-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block bg-desa-blueLight text-desa-blue text-xs font-bold px-2.5 py-1 rounded">
                Lembaga Desa
              </span>
              <span className="text-xs text-slate-400">
                {item.jumlahAnggota} Anggota
              </span>
            </div>
            <h3 className="font-heading text-xl font-bold text-desa-dark group-hover:text-desa-blue transition">
              {item.nama}
            </h3>
            <p className="text-sm text-slate-600">{item.kepanjangan}</p>
            <p className="text-xs text-slate-500 line-clamp-2 pt-1">{item.deskripsi}</p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-semibold text-desa-dark">Ketua: {item.ketua}</span>
            <span className="font-bold text-desa-orange group-hover:translate-x-0.5 transition">
              Lihat Detail →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};
