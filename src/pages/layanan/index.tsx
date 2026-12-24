import React from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { PanduanAdministrasi } from "./PanduanAdministrasi";
import { ProdukHukumList } from "./ProdukHukumList";

export const LayananRegulasiPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const activeTab = params.get("tab") === "regulasi" ? "regulasi" : "surat";
  const setActiveTab = (tab: "surat" | "regulasi") => {
    const next = new URLSearchParams(params);
    next.set("tab", tab);
    setParams(next, { replace: true });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <PageHeader
        badge="Pelayanan Publik & JDIH"
        title="Layanan & Regulasi Desa"
        subtitle="Cek syarat surat secara ringkas atau lihat arsip peraturan desa."
      />

      <div className="inline-flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
        <button
          onClick={() => setActiveTab("surat")}
          aria-pressed={activeTab === "surat"}
          className="choice px-4 py-1.5 rounded-md text-sm"
        >
          Panduan Surat
        </button>
        <button
          onClick={() => setActiveTab("regulasi")}
          aria-pressed={activeTab === "regulasi"}
          className="choice px-4 py-1.5 rounded-md text-sm"
        >
          Regulasi Desa (JDIH)
        </button>
      </div>

      {activeTab === "surat" ? <PanduanAdministrasi /> : <ProdukHukumList />}
    </div>
  );
};
