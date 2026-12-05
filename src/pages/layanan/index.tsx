import React, { useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { PanduanAdministrasi } from "./PanduanAdministrasi";
import { ProdukHukumList } from "./ProdukHukumList";

export const LayananRegulasiPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"surat" | "regulasi">("surat");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <PageHeader
        badge="Pelayanan Publik & JDIH"
        title="Layanan & Regulasi Desa"
        subtitle="Cek syarat surat secara ringkas atau lihat arsip peraturan desa."
      />

      <div className="inline-flex gap-1.5 bg-slate-100 p-1 rounded-card border border-slate-200">
        <button
          onClick={() => setActiveTab("surat")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            activeTab === "surat"
              ? "bg-desa-blue text-white shadow-xs"
              : "text-slate-600 hover:text-desa-dark"
          }`}
        >
          Panduan Surat
        </button>
        <button
          onClick={() => setActiveTab("regulasi")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            activeTab === "regulasi"
              ? "bg-desa-blue text-white shadow-xs"
              : "text-slate-600 hover:text-desa-dark"
          }`}
        >
          Regulasi Desa (JDIH)
        </button>
      </div>

      {activeTab === "surat" ? <PanduanAdministrasi /> : <ProdukHukumList />}
    </div>
  );
};
