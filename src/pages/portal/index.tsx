import React, { useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { FilePlus2, HeartHandshake, IdCard, Inbox, Route } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { SuratOnlineSection } from "./SuratOnlineSection";
import { TrackingSuratSection } from "./TrackingSuratSection";
import { CekBansosSection } from "./CekBansosSection";
import { BiodataKkSection } from "./BiodataKkSection";
import { KotakPesanSection } from "./KotakPesanSection";

const tabs = [
  { id: "surat", icon: FilePlus2, short: "Ajukan", label: "Ajukan Surat" },
  { id: "tracking", icon: Route, short: "Lacak", label: "Lacak Surat" },
  { id: "bansos", icon: HeartHandshake, short: "Bansos", label: "Cek Bansos" },
  { id: "biodata", icon: IdCard, short: "Biodata", label: "Biodata & KK Digital" },
  { id: "pesan", icon: Inbox, short: "Pesan", label: "Kotak Pesan" },
] as const;

type PortalTab = typeof tabs[number]["id"];

export const PortalWargaPage: React.FC = () => {
  const { session } = useAuth();
  const [params, setParams] = useSearchParams();
  const [tiketBaru, setTiketBaru] = useState<string>();
  const tab = tabs.find((item) => item.id === params.get("tab"))?.id ?? "surat";

  const openTab = (id: PortalTab, tiket?: string) => {
    setTiketBaru(tiket);
    const next = new URLSearchParams(params);
    next.set("tab", id);
    setParams(next, { replace: true });
  };

  if (!session || session.role !== "warga" || !session.warga) {
    return <Navigate to="/login" replace />;
  }

  const warga = session.warga;

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-9 space-y-5 sm:space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display font-semibold text-3xl sm:text-4xl">Portal Warga</h1>
        <p className="text-slate-600 text-sm">Halo, <strong className="text-desa-dark">{warga.nama}</strong></p>
      </div>

      <nav aria-label="Layanan warga" className="grid grid-cols-5 xl:flex xl:gap-8 border-b border-slate-300">
        {tabs.map(item => (
          <button
            key={item.id}
            aria-label={item.label}
            aria-pressed={tab === item.id}
            onClick={() => openTab(item.id)}
            className="flex flex-col xl:flex-row gap-2 items-center justify-center font-semibold text-caption min-[370px]:text-xs sm:text-sm text-slate-600 py-3 border-b-[3px] border-transparent hover:text-desa-blue aria-pressed:text-desa-blue aria-pressed:border-desa-orange"
          >
            <item.icon size={20} aria-hidden="true" />
            <span className="md:hidden">{item.short}</span>
            <span className="hidden md:inline">{item.label}</span>
          </button>
        ))}
      </nav>

      {tab === "surat" && <SuratOnlineSection onGoTracking={(tiket) => openTab("tracking", tiket)} />}
      {tab === "tracking" && <TrackingSuratSection tiketBaru={tiketBaru} />}
      {tab === "bansos" && <CekBansosSection />}
      {tab === "biodata" && <BiodataKkSection />}
      {tab === "pesan" && <KotakPesanSection />}
    </div>
  );
};
