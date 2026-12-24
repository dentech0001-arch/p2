import { Link } from "react-router-dom";
import { Foto } from "../../components/ui/Foto";
import type { BeritaItem } from "../../types/desa";

export function RingkasanBerita({ berita, utama = false }: { berita: BeritaItem; utama?: boolean }) {
  return (
    <article className="min-w-0 [overflow-wrap:anywhere]">
      <Link to={`/berita/${berita._id}`}
        className={`group ${utama
          ? "grid gap-y-4 sm:gap-y-3 sm:gap-x-6 sm:[&:has(img)]:grid-cols-[46%_1fr]"
          : "flex items-center gap-4"}`}>
        <div className="sm:self-end">
          <div className={`flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 ${utama ? "sm:text-sm" : ""}`}>
            <span className="text-desa-blue font-semibold">{berita.kategori}</span>
            <span>{berita.tanggal}</span>
          </div>
          <h3 className={`mt-2 text-pretty group-hover:text-desa-blue transition-colors ${utama
            ? "font-display text-[1.6rem] lg:text-[1.75rem] leading-[1.18] font-semibold tracking-tight"
            : "font-bold text-base leading-snug"}`}>
            {berita.judul}
          </h3>
        </div>
        {berita.gambar && (
          <Foto
            src={berita.gambar}
            alt=""
            className={utama
              ? "w-full aspect-[3/2] object-cover sm:col-start-1 sm:row-start-1 sm:row-span-2 sm:h-full sm:min-h-52 sm:max-h-72"
              : "order-first w-24 sm:w-28 aspect-[5/4] object-cover shrink-0"}
          />
        )}
        {utama && <p className="text-slate-600 leading-relaxed text-[15px]">{berita.ringkasan}</p>}
      </Link>
    </article>
  );
}
