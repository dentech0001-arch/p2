import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { BeritaListSection } from "./BeritaListSection";
import { GaleriFotoSection } from "./GaleriFotoSection";

export const BeritaInformasiPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <PageHeader
        badge="Kabar & Dokumentasi"
        title="Berita & Dokumentasi Desa"
        subtitle="Publikasi kegiatan pemerintahan, pembangunan, dan dokumentasi foto warga."
      />
      <BeritaListSection />
      <GaleriFotoSection />
    </div>
  );
};
