import { useDesaData } from "../../context/DesaDataContext";

function parseNominal(nominal: string) {
  return Number(nominal.replace(/[^\d]/g, "")) || 0;
}

export function TransparansiAnggaran() {
  const { anggaranList } = useDesaData();
  const max = Math.max(1, ...anggaranList.map(a => parseNominal(a.nominal)));

  return (
    <section id="anggaran" className="bg-white p-4 sm:p-7 border border-slate-200 rounded-card">
      <div className="section-heading">
        <h2 className="section-title">Transparansi anggaran</h2>
        <span className="font-semibold text-sm text-desa-blueDeep">APBDes {anggaranList[0]?.tahun}</span>
      </div>
      <dl className="divide-y divide-slate-200">
        {anggaranList.map(ang => (
          <div key={ang._id} className="grid sm:grid-cols-[1fr_1.5fr] items-center py-4 first:pt-0 gap-2 sm:gap-6">
            <dt>
              <p className="font-semibold">{ang.title}</p>
              <p className="text-sm text-slate-500">{ang.desc}</p>
            </dt>
            <dd className="grid lg:grid-cols-[1fr_auto] items-center gap-2 lg:gap-6">
              <div aria-hidden="true" className="h-3 bg-desa-blueLight">
                <div className="h-full bg-desa-blue animate-chart-grow-x" style={{ width: `${parseNominal(ang.nominal) / max * 100}%` }} />
              </div>
              <span className="font-bold tabular-nums lg:w-44 lg:text-right text-desa-blueDeep">{ang.nominal}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
