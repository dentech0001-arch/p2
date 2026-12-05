import React from "react";

interface TrackingProps {
  judulSurat: string;
  tanggal?: string;
  currentStep: 1 | 2 | 3 | 4;
}

export const TrackingSurat: React.FC<TrackingProps> = ({ judulSurat, tanggal, currentStep }) => {
  const steps = [
    "Diajukan",
    "Diverifikasi petugas",
    "Diproses kepala desa",
    "Selesai / siap diambil",
  ];

  return (
    <div className="bg-desa-white p-6 rounded-card border border-slate-200">
      <div className="mb-4">
        <h3 className="font-heading text-xl font-bold text-desa-dark">{judulSurat}</h3>
        {tanggal && <p className="text-xs text-slate-500 mt-0.5">{tanggal}</p>}
      </div>
      <div className="space-y-3">
        {steps.map((label, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <div
              key={label}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                isCurrent
                  ? "bg-desa-blueLight border-desa-blue font-semibold text-desa-dark"
                  : isDone
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-slate-50 border-slate-200 text-slate-400"
              }`}
            >
              <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-white border">
                {isDone ? "✓" : stepNum}
              </span>
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
