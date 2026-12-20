import React from "react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export const LembagaDesaGrid: React.FC = () => {
  const { lembagaList } = useDesaData();

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {lembagaList.map((item) => (
        <Link
          key={item._id}
          to={`/lembaga/${item._id}`}
          className="group bg-white p-5 rounded-lg border border-slate-200 hover:border-desa-blue transition flex flex-col justify-between space-y-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold text-desa-blue">Lembaga Desa</span>
              <span>{item.jumlahAnggota} Anggota</span>
            </div>
            <h3 className="font-heading text-lg font-bold text-desa-dark group-hover:text-desa-blue transition">
              {item.nama}
            </h3>
            <p className="text-xs font-medium text-slate-600">{item.kepanjangan}</p>
            <p className="text-xs text-slate-500 line-clamp-2 pt-0.5">{item.deskripsi}</p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-medium text-desa-dark">Ketua: {item.ketua}</span>
            <span className="font-semibold text-desa-blue">Detail →</span>
          </div>
        </Link>
      ))}
    </div>
  );
};
