import { ArrowUpRight } from "lucide-react";
import { Foto } from "../../components/ui/Foto";
import type { ProdukUMKM } from "../../types/desa";

export function DaftarProduk({ produk, ringkas = false }: { produk: ProdukUMKM[]; ringkas?: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {produk.map(item => {
        const pesan = `Halo ${item.penjual}, saya tertarik membeli ${item.nama}`;
        return (
          <li key={item._id} className={`flex gap-4 min-w-0 ${ringkas ? "max-sm:flex-row" : ""} flex-col`}>
            <Foto src={item.gambar ?? ""} alt=""
              className={`w-full aspect-[3/2] object-cover ${ringkas ? "max-sm:w-[32%] max-sm:aspect-square max-sm:self-start" : ""}`}
            />
            <div className="flex flex-col items-start flex-1 gap-1.5 [overflow-wrap:anywhere]">
              <p className="text-sm text-slate-600">{item.kategori} · {item.penjual}</p>
              <h3 className="font-semibold text-lg">{item.nama}</h3>
              <p className="font-bold text-desa-blueDeep">{item.harga}</p>
              {!ringkas && item.deskripsi && <p className="text-slate-600 text-[15px] leading-relaxed">{item.deskripsi}</p>}
              <a
                href={`https://wa.me/${item.wa}?text=${encodeURIComponent(pesan)}`}
                aria-label={`Hubungi penjual ${item.nama} via WhatsApp`}
                target="_blank" rel="noreferrer"
                className="section-link mt-auto py-2"
              >
                Hubungi penjual <ArrowUpRight size={17} />
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
