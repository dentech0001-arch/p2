import React, { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { DesaLogo } from "../../components/brand/DesaLogo";

export const LoginPage: React.FC = () => {
  const { session, loginWarga } = useAuth();
  const { desaSettings } = useDesaData();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const suratParam = searchParams.get("surat");
  const targetPortal = suratParam ? `/portal?surat=${encodeURIComponent(suratParam)}` : "/portal";

  const [nik, setNik] = useState("");
  const [pin, setPin] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (session?.role === "warga") {
    return <Navigate to={targetPortal} replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const res = loginWarga(nik, pin);
    if (res.ok) navigate(targetPortal);
    else setErrorMsg(res.message || "Gagal login.");
  };

  return (
    <div className="min-h-[calc(100vh-180px)] py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="bg-desa-dark text-white p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="pb-4 border-b border-white/15">
              <DesaLogo variant="light" size="lg" />
            </div>
            <p className="text-caption font-bold uppercase tracking-wider text-orange-200">
              Layanan Mandiri Warga
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl leading-tight font-bold">
              Portal Warga {desaSettings.namaDesa}
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Masuk menggunakan Nomor Induk Kependudukan (NIK) dan PIN keamanan untuk mengakses layanan administrasi desa secara daring.
            </p>
          </div>

          <div className="bg-white/5 border border-white/15 p-4 rounded-md text-xs space-y-2 text-slate-200">
            <p className="font-semibold text-white">Layanan yang Tersedia:</p>
            <ul className="space-y-1 list-disc pl-4 text-slate-300">
              <li>Pengajuan surat keterangan secara online</li>
              <li>Pelacakan status proses pengajuan surat</li>
              <li>Informasi kepesertaan bantuan sosial</li>
              <li>Salinan Kartu Keluarga digital</li>
            </ul>
            <p className="pt-1 text-caption text-slate-400">
              Belum memiliki PIN atau lupa PIN? Hubungi operator pelayanan di {desaSettings.noHotlineDisplay}.
            </p>
          </div>
        </div>

        <div className="p-8 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-desa-dark">Masuk Akun Warga</h2>
            <p className="text-sm text-slate-600">Masukkan 16 digit NIK sesuai KTP Elektronik Anda.</p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-desa-dark mb-1">
                Nomor Induk Kependudukan (NIK)
              </label>
              <input
                type="text"
                maxLength={16}
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                placeholder="Masukkan 16 digit NIK"
                className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-desa-blue font-mono text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-desa-dark mb-1">
                PIN Keamanan (6 Digit)
              </label>
              <input
                type="password"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Masukkan 6 digit PIN"
                className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-desa-blue font-mono text-sm"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-desa-blue hover:bg-desa-blueDeep text-white font-semibold py-2.5 rounded-md text-sm transition"
            >
              Masuk ke Portal Warga
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
