import { ChevronDown, Megaphone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";

export function PengumumanBanner() {
  const { pengumumanList } = useDesaData();
  const { hash } = useLocation();
  const utama = pengumumanList.find(item => item.aktif) ?? pengumumanList[0];
  if (!utama) return null;

  return (
    <details id="highlight-desa" open={hash === "#highlight-desa"} className="group border-b border-desa-blueSky bg-desa-blueLight">
      <summary className="page-width flex gap-3 sm:gap-5 items-center cursor-pointer py-4 text-sm list-none [&::-webkit-details-marker]:hidden">
        <span className="flex gap-2 items-center text-desa-blueDeep font-bold sm:pr-5 sm:border-r sm:border-desa-blueSky">
          <Megaphone size={20} aria-hidden="true" />
          <span className="max-sm:sr-only">Pengumuman</span>
        </span>
        <span className="font-semibold flex-1">{utama.judul}</span>
        <span className="inline-flex items-center gap-2 text-desa-blue font-semibold">
          <span className="hidden sm:inline group-open:hidden">Semua pengumuman</span>
          <span className="hidden sm:group-open:inline">Tutup</span>
          <ChevronDown size={18} className="group-open:rotate-180 motion-safe:transition-transform" />
        </span>
      </summary>
      <div className="page-width grid md:grid-cols-2 gap-x-12 pb-2">
        {[utama, ...pengumumanList.filter(p => p !== utama)].map(item => (
          <article key={item._id} className="py-5 border-t border-desa-blueSky space-y-1.5">
            <p className="text-sm text-slate-600">{item.tanggal}</p>
            <h2 className="font-bold text-lg">{item.judul}</h2>
            <p className="leading-relaxed">{item.isi}</p>
          </article>
        ))}
      </div>
    </details>
  );
}
