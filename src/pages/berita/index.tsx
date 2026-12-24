import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { BeritaListSection } from "./BeritaListSection";
import { GaleriFotoSection } from "./GaleriFotoSection";

export const BeritaInformasiPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="page-width py-10 space-y-10">
        <PageHeader badge="Kabar warga" title="Berita desa" />
        <BeritaListSection />
        <GaleriFotoSection />
      </div>
    </div>
  );
};
