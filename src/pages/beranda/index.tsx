import { PengumumanBanner } from "./PengumumanBanner";
import { HeroSection } from "./HeroSection";
import { StatistikRingkasanSection } from "./StatistikRingkasanSection";
import { HighlightInfoBeranda } from "./HighlightInfoBeranda";
import { AksesCepatSambutan } from "./AksesCepatSambutan";
import { LapakPreview } from "./LapakPreview";

export function BerandaPage() {
  return (
    <div className="space-y-10 lg:space-y-14 pb-12 bg-white">
      <div>
        <HeroSection />
        <PengumumanBanner />
      </div>
      <HighlightInfoBeranda />
      <AksesCepatSambutan />
      <StatistikRingkasanSection />
      <LapakPreview />
    </div>
  );
}
