import { PageHeader } from "../../components/ui/PageHeader";
import { useDesaData } from "../../context/DesaDataContext";
import { LapakUmkmGrid } from "./LapakUmkmGrid";

export function PotensiLapakPage() {
  const { desaSettings } = useDesaData();

  return (
    <div className="bg-white">
      <div className="page-width py-10 space-y-10">
        <PageHeader badge={desaSettings.namaDesa} title="Lapak warga"
          subtitle="Pilih produk dan hubungi penjual langsung lewat WhatsApp." />
        <LapakUmkmGrid />
        <section className="pt-5 border-t border-slate-200 grid sm:grid-cols-2 gap-6">
          <div>
            <h2 className="font-bold mb-1">Pertanian dan perkebunan</h2>
            <p className="text-slate-600 leading-relaxed">
              Kelompok tani di {desaSettings.jumlahDusun.toLowerCase()} menghasilkan padi organik, kopi, dan madu hutan.
            </p>
          </div>
          <div>
            <h2 className="font-bold mb-1">BUMDes dan koperasi desa</h2>
            <p className="text-slate-600 leading-relaxed">
              Pelaku usaha bisa mendapat pendampingan kemasan, pemasaran, distribusi produk, dan permodalan mikro.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
