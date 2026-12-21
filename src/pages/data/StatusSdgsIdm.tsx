import React from "react";
import { AnimatedNumber } from "../../components/ui/AnimatedNumber";
import { useDesaData } from "../../context/DesaDataContext";

export const StatusSdgsIdm: React.FC = () => {
  const { desaSettings } = useDesaData();
  const sdgsScore = desaSettings.skorSdgs;
  const idmScore = desaSettings.skorIdm;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  const sdgsDash = Math.min(1, sdgsScore / 100) * circumference;
  const idmDash = Math.min(1, idmScore) * circumference;

  return (
    <section className="grid md:grid-cols-2 gap-6">
      <div className="bg-desa-white p-4 sm:p-6 rounded-card border border-slate-200 flex items-center justify-between gap-4 animate-fade-slide-up">
        <div className="space-y-2">
          <h2 className="font-heading text-lg sm:text-2xl font-bold text-desa-dark">Pencapaian 18 Tujuan SDGs</h2>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-desa-blueDeep">
            <AnimatedNumber value={sdgsScore} decimals={2} /> / 100
          </p>
          <p className="text-sm text-slate-600">Rata-rata pencapaian 18 indikator SDGs Desa tahun berjalan.</p>
        </div>

        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
            <circle cx="44" cy="44" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="9" />
            <circle
              cx="44"
              cy="44"
              r={radius}
              fill="none"
              className="animate-donut-draw stroke-desa-blueDeep"
              strokeWidth="9"
              strokeLinecap="round"
              style={
                {
                  "--seg-len": `${sdgsDash}`,
                  "--circ": `${circumference}`,
                } as React.CSSProperties
              }
            />
          </svg>
          <span className="absolute text-xs font-extrabold text-desa-dark">{sdgsScore.toFixed(1)}%</span>
        </div>
      </div>

      <div
        style={{ animationDelay: "120ms" }}
        className="bg-desa-white p-4 sm:p-6 rounded-card border border-slate-200 flex items-center justify-between gap-4 animate-fade-slide-up"
      >
        <div className="space-y-2">
          <h2 className="font-heading text-lg sm:text-2xl font-bold text-desa-dark">Skor Indeks Desa Membangun</h2>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-desa-blue">
            <AnimatedNumber value={idmScore} decimals={4} /> ({desaSettings.statusIdm})
          </p>
          <p className="text-sm text-slate-600">Meliputi Indeks Ketahanan Sosial, Ekonomi, dan Ekologi.</p>
        </div>

        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
            <circle cx="44" cy="44" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="9" />
            <circle
              cx="44"
              cy="44"
              r={radius}
              fill="none"
              className="animate-donut-draw stroke-desa-blue"
              strokeWidth="9"
              strokeLinecap="round"
              style={
                {
                  "--seg-len": `${idmDash}`,
                  "--circ": `${circumference}`,
                  animationDelay: "120ms",
                } as React.CSSProperties
              }
            />
          </svg>
          <span className="absolute text-xs font-extrabold text-desa-dark">{(idmScore * 100).toFixed(1)}%</span>
        </div>
      </div>
    </section>
  );
};
