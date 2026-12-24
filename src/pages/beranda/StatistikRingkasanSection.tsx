import { ArrowRight, FileText, Landmark } from "lucide-react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export function StatistikRingkasanSection() {
  const { wargaList, anggaranList, desaSettings, hukumList } = useDesaData();
  const totalPenduduk = desaSettings.jumlahPendudukDasar + Math.max(0, wargaList.length - 3);
  const [pagu, , realisasi] = anggaranList;
  const [regulasi] = hukumList;
  const stats = [
    ["Penduduk", totalPenduduk.toLocaleString("id-ID")],
    ["Kepala keluarga", desaSettings.jumlahKkDasar.toLocaleString("id-ID")],
    ["Skor SDGs", desaSettings.skorSdgs.toLocaleString("id-ID", { minimumFractionDigits: 1 })],
    [`IDM · ${desaSettings.statusIdm}`, desaSettings.skorIdm.toLocaleString("id-ID", { minimumFractionDigits: 4 })],
    [`Pagu APBDes ${pagu?.tahun ?? ""}`, pagu?.nominal ?? "Belum tersedia"],
  ];

  return (
    <section className="page-width">
      <div className="section-heading">
        <h2 className="section-title">Desa dalam angka</h2>
        <Link to="/data" className="section-link">Lihat data <ArrowRight size={17} /></Link>
      </div>
      <dl className="grid grid-cols-2 gap-y-5 md:grid-cols-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.5fr] py-2">
        {stats.map(([label, value]) => (
          <div key={label} className="last:col-span-2 lg:last:col-span-1 border-slate-200 even:border-l even:pl-4 md:[&:nth-child(3)]:border-l md:[&:nth-child(3)]:pl-4 lg:last:border-l lg:last:pl-4">
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 text-2xl sm:text-[1.65rem] font-bold text-desa-blueDeep">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 grid md:grid-cols-2 gap-5 md:gap-8 pt-6 border-t border-slate-200">
        {regulasi && (
          <Link to="/layanan?tab=regulasi" className="flex gap-3 items-start group text-sm">
            <FileText size={20} className="text-desa-blue shrink-0" />
            <div>
              <strong className="block text-desa-blue group-hover:underline mb-1">{regulasi.kategori}</strong>
              {regulasi.nomor} — {regulasi.judul}
            </div>
          </Link>
        )}
        {realisasi && (
          <Link to="/data#anggaran" className="flex gap-3 items-start group text-sm">
            <Landmark size={20} className="text-desa-blue shrink-0" />
            <div>
              <strong className="block text-desa-blue group-hover:underline mb-1">{realisasi.title}</strong>
              {realisasi.nominal} ({realisasi.desc})
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
