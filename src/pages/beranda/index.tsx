import React from "react";
import { PengumumanBanner } from "./PengumumanBanner";
import { HeroSearchSection } from "./HeroSearchSection";
import { StatistikRingkasanSection } from "./StatistikRingkasanSection";
import { HighlightInfoBeranda } from "./HighlightInfoBeranda";
import { AksesCepatSambutan } from "./AksesCepatSambutan";
import { BeritaLapakPreview } from "./BeritaLapakPreview";

export const BerandaPage: React.FC = () => {
  return (
    <div className="space-y-10 lg:space-y-12 pb-8">
      <div>
        <PengumumanBanner />
        <HeroSearchSection />
      </div>
      <StatistikRingkasanSection />
      <HighlightInfoBeranda />
      <AksesCepatSambutan />
      <BeritaLapakPreview />
    </div>
  );
};
