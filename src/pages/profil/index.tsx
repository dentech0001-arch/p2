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

      <div className="inline-flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
        <button
          onClick={() => setSubTab("profil")}
          aria-pressed={subTab === "profil"}
          className="choice px-4 py-1.5 rounded-md  text-sm"
        >
          Profil Desa
        </button>
        <button
          onClick={() => setSubTab("lembaga")}
          aria-pressed={subTab === "lembaga"}
          className="choice px-4 py-1.5 rounded-md  text-sm"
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
