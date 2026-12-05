import React, { useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { useDesaData } from "../../context/DesaDataContext";
import { ProfilDesaSection } from "./ProfilDesaSection";
import { PetaDesaSection } from "./PetaDesaSection";
import { LembagaDesaGrid } from "./LembagaDesaGrid";

export const ProfilLembagaPage: React.FC = () => {
  const [subTab, setSubTab] = useState<"profil" | "lembaga">("profil");
  const { lembagaList, desaSettings } = useDesaData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <PageHeader
        badge="Tentang Desa"
        title={`Profil & Lembaga ${desaSettings.namaDesa}`}
        subtitle="Informasi sejarah, visi misi, struktur pemerintahan, peta wilayah, serta lembaga mitra desa."
      />

      <div className="inline-flex gap-1.5 bg-slate-100 p-1 rounded-card border border-slate-200">
        <button
          onClick={() => setSubTab("profil")}
          className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
            subTab === "profil"
              ? "bg-desa-blue text-white shadow-xs"
              : "text-slate-600 hover:text-desa-dark"
          }`}
        >
          Profil Desa
        </button>
        <button
          onClick={() => setSubTab("lembaga")}
          className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
            subTab === "lembaga"
              ? "bg-desa-blue text-white shadow-xs"
              : "text-slate-600 hover:text-desa-dark"
          }`}
        >
          Lembaga Desa ({lembagaList.length})
        </button>
      </div>

      {subTab === "profil" ? (
        <div className="space-y-8">
          <ProfilDesaSection />
          <PetaDesaSection />
        </div>
      ) : (
        <LembagaDesaGrid />
      )}
    </div>
  );
};
