import React, { useState } from "react";
import { statistikPendudukData } from "../../data/mockData";
import { AnimatedNumber } from "../../components/ui/AnimatedNumber";

type ChartMode = "batang" | "horizontal" | "lingkaran" | "tabel";

export const StatistikKependudukan: React.FC = () => {
  const [kategoriPenduduk, setKategoriPenduduk] = useState("Umur");
  const [chartMode, setChartMode] = useState<ChartMode>("batang");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const rows = statistikPendudukData[kategoriPenduduk] || [];
  const totalJiwa = rows.reduce((acc, r) => acc + r.jumlah, 0);
  const maxJumlah = Math.max(...rows.map((r) => r.jumlah), 1);

  const segmentColors = ["#1154B4", "#E6600A", "#529CF1", "#FFAA62", "#0A397F"];

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  let accumulatedRatio = 0;
  const donutSegments = rows.map((r, i) => {
    const ratio = totalJiwa > 0 ? r.jumlah / totalJiwa : 0;
    const segmentLength = ratio * circumference;
    const offset = -accumulatedRatio * circumference;
    accumulatedRatio += ratio;
    return {
      ...r,
      color: segmentColors[i % segmentColors.length],
      segmentLength,
      offset,
    };
  });

  const activeSegment = hoveredIdx !== null ? donutSegments[hoveredIdx] : null;
  const chartAnimKey = `${kategoriPenduduk}-${chartMode}`;

  return (
    <section className="bg-desa-white p-6 rounded-card border border-slate-200 space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-desa-orange">Basis Data Kependudukan</span>
          <h2 className="font-heading text-[26px] font-bold text-desa-dark">Statistik Demografi Desa</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
            {[
              { id: "batang", label: "Diagram Batang" },
              { id: "horizontal", label: "Grafik Baris" },
              { id: "lingkaran", label: "Diagram Lingkaran" },
              { id: "tabel", label: "Tabel Rinci" },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setHoveredIdx(null);
                  setChartMode(mode.id as ChartMode);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  chartMode === mode.id
                    ? "bg-desa-white text-desa-blue shadow-xs border border-slate-200"
                    : "text-slate-600 hover:text-desa-dark"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <select
            value={kategoriPenduduk}
            onChange={(e) => {
              setHoveredIdx(null);
              setKategoriPenduduk(e.target.value);
            }}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-desa-white font-semibold text-xs text-desa-dark"
          >
            <option value="Umur">Kelompok Umur</option>
            <option value="Pendidikan">Tingkat Pendidikan</option>
            <option value="Pekerjaan">Mata Pencaharian</option>
            <option value="Agama">Agama</option>
            <option value="Gol. Darah">Golongan Darah</option>
            <option value="Perkawinan">Status Perkawinan</option>
          </select>
        </div>
      </div>

      {chartMode === "batang" && (
        <div key={chartAnimKey} className="bg-slate-50 p-6 rounded-card border border-slate-200 space-y-4">
          <div className="h-64 flex items-end justify-around gap-4 pt-8 px-4 border-b border-slate-300">
            {rows.map((r, idx) => {
              const heightPct = Math.max(12, Math.round((r.jumlah / maxJumlah) * 100));
              const isOrange = idx % 2 === 1;
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={r.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="flex-1 max-w-[140px] flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
                >
                  <span
                    style={{ animationDelay: `${idx * 100}ms` }}
                    className={`animate-badge-pop text-xs font-bold text-desa-dark bg-white px-2 py-0.5 rounded border transition-transform duration-200 ${
                      isHovered ? "border-desa-blue shadow-sm scale-105" : "border-slate-200"
                    }`}
                  >
                    <AnimatedNumber value={r.jumlah} /> ({r.persen})
                  </span>
                  <div
                    style={{
                      height: `${heightPct}%`,
                      animationDelay: `${idx * 100}ms`,
                    }}
                    className={`animate-chart-grow-y w-full rounded-t-md transition-all duration-200 ${
                      isOrange ? "bg-desa-orange" : "bg-desa-blue"
                    } ${isHovered ? "brightness-110 shadow-md" : ""}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-around gap-4 px-4 text-center">
            {rows.map((r, idx) => (
              <div
                key={r.label}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="flex-1 max-w-[140px] text-xs font-semibold text-slate-700 animate-fade-slide-up"
              >
                {r.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {chartMode === "horizontal" && (
        <div key={chartAnimKey} className="space-y-4 bg-slate-50 p-6 rounded-card border border-slate-200">
          {rows.map((r, idx) => {
            const widthPct = Math.max(8, Math.round((r.jumlah / maxJumlah) * 100));
            const isOrange = idx % 2 === 1;
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={r.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="space-y-1.5 animate-fade-slide-up"
              >
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-desa-dark">{r.label}</span>
                  <span className="font-mono text-xs font-bold text-slate-700">
                    <AnimatedNumber value={r.jumlah} /> Jiwa ({r.persen})
                  </span>
                </div>
                <div className="w-full h-4 bg-white rounded-sm overflow-hidden border border-slate-200">
                  <div
                    style={{
                      width: `${widthPct}%`,
                      animationDelay: `${idx * 100}ms`,
                    }}
                    className={`animate-chart-grow-x h-full transition-all duration-200 ${
                      isOrange ? "bg-desa-orange" : "bg-desa-blue"
                    } ${isHovered ? "brightness-110" : ""}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {chartMode === "lingkaran" && (
        <div key={chartAnimKey} className="grid md:grid-cols-2 gap-8 items-center bg-slate-50 p-6 rounded-card border border-slate-200">
          <div className="flex justify-center">
            <div className="relative w-60 h-60 flex items-center justify-center">
              <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90">
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="28"
                />
                {donutSegments.map((seg, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <circle
                      key={seg.label}
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={isHovered ? 34 : 28}
                      strokeDashoffset={seg.offset}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      style={
                        {
                          "--seg-len": `${seg.segmentLength}`,
                          "--circ": `${circumference}`,
                          animationDelay: `${idx * 120}ms`,
                          transition: "stroke-width 200ms ease",
                        } as React.CSSProperties
                      }
                      className="animate-donut-draw cursor-pointer"
                    />
                  );
                })}
              </svg>

              <div className="absolute w-32 h-32 rounded-full bg-desa-white flex flex-col items-center justify-center text-center border border-slate-200 px-2 pointer-events-none transition-all duration-300">
                <span className="text-caption font-semibold uppercase text-slate-500 line-clamp-1">
                  {activeSegment ? activeSegment.label : "Total Tercatat"}
                </span>
                <span className="text-xl font-extrabold text-desa-dark">
                  {activeSegment ? (
                    activeSegment.jumlah.toLocaleString("id-ID")
                  ) : (
                    <AnimatedNumber value={totalJiwa} />
                  )}
                </span>
                <span className="text-caption text-desa-blue font-semibold">
                  {activeSegment ? activeSegment.persen : "Jiwa"}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {donutSegments.map((r, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={r.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{ animationDelay: `${idx * 80}ms` }}
                  className={`flex items-center justify-between bg-white p-3 rounded-lg border transition cursor-pointer animate-fade-slide-up ${
                    isHovered ? "border-desa-blue shadow-xs translate-x-1" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{ backgroundColor: r.color }}
                      className="w-3.5 h-3.5 rounded-xs shrink-0"
                    />
                    <span className="text-sm font-medium text-desa-dark">{r.label}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-desa-dark">
                    <AnimatedNumber value={r.jumlah} /> ({r.persen})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {chartMode === "tabel" && (
        <div key={chartAnimKey} className="overflow-x-auto border border-slate-200 rounded-lg animate-fade-slide-up">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-desa-blueLight text-desa-dark border-b border-slate-200">
                <th className="p-3">Klasifikasi ({kategoriPenduduk})</th>
                <th className="p-3">Jumlah Penduduk</th>
                <th className="p-3">Proporsi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((r, idx) => {
                const widthPct = totalJiwa > 0 ? Math.round((r.jumlah / totalJiwa) * 100) : 0;
                return (
                  <tr key={r.label} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-medium">{r.label}</td>
                    <td className="p-3 font-mono font-semibold text-desa-blue">
                      <AnimatedNumber value={r.jumlah} /> Jiwa
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{
                              width: `${widthPct}%`,
                              animationDelay: `${idx * 90}ms`,
                            }}
                            className="animate-chart-grow-x h-full bg-desa-orange"
                          />
                        </div>
                        <span className="font-mono font-semibold text-desa-orange">{r.persen}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
