import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";
import { RingkasanBerita } from "../berita/RingkasanBerita";

const agenda = [
  { tanggal: "2026-11-28", jam: "07.00", kegiatan: "Kerja Bakti Saluran Irigasi Dusun II", lokasi: "Dusun II Mekarsari" },
  { tanggal: "2026-12-05", jam: "08.30", kegiatan: "Penyaluran BLT Dana Desa Tahap IV", lokasi: "Balai Desa" },
  { tanggal: "2026-12-10", jam: "08.00", kegiatan: "Posyandu Terpadu Balita & Lansia", lokasi: "Balai RW 01 – RW 12" },
];
const bulan = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "Asia/Jakarta" });

export function HighlightInfoBeranda() {
  const { beritaList } = useDesaData();
  const [utama, ...lainnya] = beritaList.slice(0, 3);

  return (
    <div className="page-width grid gap-9 lg:gap-12 lg:grid-cols-[1.85fr_1fr]">
      <section>
        <div className="section-heading">
          <h2 className="section-title">Berita desa</h2>
          <Link className="section-link" to="/berita">Semua berita <ArrowRight size={17} /></Link>
        </div>
        {utama ? <RingkasanBerita berita={utama} utama /> : <p>Belum ada berita.</p>}
        {lainnya.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-200 grid sm:grid-cols-2 gap-5">
            {lainnya.map(item => <RingkasanBerita key={item._id} berita={item} />)}
          </div>
        )}
      </section>
      <section>
        <div className="section-heading">
          <h2 className="section-title">Agenda warga</h2>
          <span className="text-sm text-slate-600">{agenda[0].tanggal.slice(0, 4)}</span>
        </div>
        <ol className="divide-y divide-slate-200">
          {agenda.map(({ tanggal, jam, kegiatan, lokasi }) => (
            <li key={tanggal} className="py-5 first:pt-0 last:pb-0 flex items-start gap-4">
              <time dateTime={tanggal} className="text-center w-14 shrink-0 border-t-[3px] border-desa-orange pt-1 font-semibold text-desa-blueDeep">
                <span className="block font-display text-[2rem] leading-none">{tanggal.slice(-2)}</span>
                <span className="text-sm uppercase">{bulan.format(new Date(tanggal))}</span>
              </time>
              <div>
                <h3 className="font-bold text-base leading-snug text-balance">{kegiatan}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><MapPin size={15} />{lokasi}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Clock3 size={15} />{jam} WIB</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
