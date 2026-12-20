import React, { useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { SuratOnlineSection } from "./SuratOnlineSection";
import { TrackingSuratSection } from "./TrackingSuratSection";
import { CekBansosSection } from "./CekBansosSection";
import { BiodataKkSection } from "./BiodataKkSection";
import { KotakPesanSection } from "./KotakPesanSection";

const tabs = [
  { id: "surat", label: "Ajukan Surat" },
  { id: "tracking", label: "Tracking Surat" },
  { id: "bansos", label: "Cek Status Bantuan" },
  { id: "biodata", label: "Biodata & KK Digital" },
  { id: "pesan", label: "Kotak Pesan" },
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <PageHeader
        badge={`Selamat Datang, ${warga.nama} (NIK: ${warga.nik})`}
        title="Portal Warga"
        subtitle="Layanan mandiri ajukan surat, tracking progres surat, cek bansos, biodata, dan kotak pesan."
      />

      <div className="inline-flex flex-wrap gap-1 bg-white p-1 rounded-lg border border-slate-200">
        {tabs.map((item) => (
          <button
            key={item.id}
            aria-pressed={tab === item.id}
            onClick={() => openTab(item.id)}
            className={`px-3 sm:px-4 py-2.5 rounded-md text-sm font-semibold transition ${
              tab === item.id
                ? "bg-desa-blue text-white"
                : "text-slate-600 hover:text-desa-dark"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "surat" && <SuratOnlineSection onGoTracking={(tiket) => openTab("tracking", tiket)} />}
      {tab === "tracking" && <TrackingSuratSection tiketBaru={tiketBaru} />}
      {tab === "bansos" && <CekBansosSection />}
      {tab === "biodata" && <BiodataKkSection />}
      {tab === "pesan" && <KotakPesanSection />}
    </div>
  );
};
