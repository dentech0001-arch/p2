import React from "react";
import { PengumumanBanner } from "./PengumumanBanner";
import { HeroSection } from "./HeroSection";
import { StatistikRingkasanSection } from "./StatistikRingkasanSection";
import { HighlightInfoBeranda } from "./HighlightInfoBeranda";
import { AksesCepatSambutan } from "./AksesCepatSambutan";
import { BeritaLapakPreview } from "./BeritaLapakPreview";

export const BerandaPage: React.FC = () => {
  return (
    <div className="space-y-10 lg:space-y-12 pb-12 bg-white">
      <div>
        <PengumumanBanner />
        <HeroSection />
        <StatistikRingkasanSection />
      </div>
      <HighlightInfoBeranda />
      <AksesCepatSambutan />
      <BeritaLapakPreview />
    </div>
  );
};
