import React from "react";
import { useDesaData } from "../../context/DesaDataContext";

function parseNominal(nominal: string): number {
  const digits = nominal.replace(/[^\d]/g, "");
  return Number(digits) || 0;
}

export const TransparansiAnggaran: React.FC = () => {
  const { anggaranList } = useDesaData();
  const maxAnggaran = Math.max(...anggaranList.map((a) => parseNominal(a.nominal)), 1);

  return (
    <section className="space-y-4">
      <h2 className="font-heading text-[28px] font-bold text-desa-dark">Transparansi Anggaran</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {anggaranList.map((ang, idx) => {
          const val = parseNominal(ang.nominal);
          const pct = Math.max(8, Math.round((val / maxAnggaran) * 100));
          const isEven = idx % 2 === 1;
          return (
            <div
              key={ang._id}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="bg-desa-white p-5 rounded-card border border-slate-200 hover:border-desa-blue transition space-y-3 animate-fade-slide-up"
            >
              <p className="text-sm font-semibold text-desa-blue">{ang.title}</p>
              <p className="text-xl font-bold text-desa-dark">{ang.nominal}</p>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  style={{
                    width: `${pct}%`,
                    animationDelay: `${idx * 120}ms`,
                  }}
                  className={`animate-chart-grow-x h-full rounded-full ${
                    isEven ? "bg-desa-orange" : "bg-desa-blue"
                  }`}
                />
              </div>
              <p className="text-xs text-slate-500">{ang.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
