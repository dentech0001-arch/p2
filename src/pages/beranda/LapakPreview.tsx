import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDesaData } from "../../context/DesaDataContext";
import { DaftarProduk } from "../potensi/DaftarProduk";

export function LapakPreview() {
  const { umkmList } = useDesaData();
  if (umkmList.length === 0) return null;

  return (
    <section className="page-width">
      <div className="section-heading">
        <h2 className="section-title">Lapak warga</h2>
        <Link to="/potensi" className="section-link">Semua produk <ArrowRight size={17} /></Link>
      </div>
      <DaftarProduk produk={umkmList.slice(0, 3)} ringkas />
    </section>
  );
}
