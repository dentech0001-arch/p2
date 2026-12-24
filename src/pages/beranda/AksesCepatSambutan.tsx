import { ArrowRight, ChevronRight, House, IdCard, Store, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Foto } from "../../components/ui/Foto";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { DAFTAR_JENIS_SURAT_DESA } from "../../data/jenisSuratList";

const layanan = [
  { kode: "SP-KTP", label: "Pengantar e-KTP", icon: IdCard },
  { kode: "SP-KK", label: "Perubahan kartu keluarga", icon: Users },
  { kode: "SKD", label: "Surat keterangan domisili", icon: House },
  { kode: "SKU", label: "Surat keterangan usaha", icon: Store },
];

export function AksesCepatSambutan() {
  const { session } = useAuth();
  const { desaSettings: desa } = useDesaData();
  const tujuan = session?.role === "warga" ? "/portal" : "/login";

  return (
    <div className="bg-desa-canvas border-y border-slate-200">
      <div className="page-width grid lg:grid-cols-2 py-9 lg:py-12 items-center gap-9 lg:gap-20">
        <section>
          <div className="section-heading mb-0">
            <h2 className="section-title">Layanan surat</h2>
            <Link to="/layanan" className="section-link">
              {DAFTAR_JENIS_SURAT_DESA.length} layanan <ArrowRight size={17} />
            </Link>
          </div>
          <ul className="divide-y divide-slate-200">
            {layanan.map(({ kode, label, icon: Icon }) => (
              <li key={kode}>
                <Link to={`${tujuan}?surat=${kode}`} className="flex items-center py-3.5 gap-3 font-medium hover:text-desa-blue">
                  <Icon size={20} className="text-desa-blue shrink-0" /> {label}
                  <ChevronRight size={18} className="ml-auto shrink-0 text-slate-500" />
                </Link>
              </li>
            ))}
          </ul>
          <Link to={tujuan} className="action-surat mt-3 inline-flex items-center justify-center gap-3 max-sm:w-full py-3 px-5 rounded-md text-sm">
            Ajukan surat online <ArrowRight size={18} />
          </Link>
        </section>
        <section className="border-t lg:border-t-0 lg:border-l border-slate-300 pt-7 lg:pt-0 lg:pl-12">
          <h2 className="flex items-center gap-3 text-sm font-bold text-desa-blueDeep">
            <span className="w-8 h-[3px] bg-desa-orange" aria-hidden="true" /> Sambutan kepala desa
          </h2>
          <blockquote className="mt-5 font-display text-xl sm:text-2xl leading-relaxed sm:leading-normal text-desa-dark">
            “{desa.sambutanKades}”
          </blockquote>
          <div className="mt-6 flex items-center gap-4">
            <Foto src={desa.fotoKadesUrl} alt="" className="w-16 h-20 object-cover object-top" />
            <div>
              <p className="font-bold">{desa.namaKades}</p>
              <p className="text-sm text-slate-600">Kepala {desa.namaDesa}</p>
            </div>
          </div>
          <Link to="/profil" className="section-link mt-5">
            Profil pemerintahan desa <ArrowRight size={17} />
          </Link>
        </section>
      </div>
    </div>
  );
}
