import React, { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";
import { DesaLogo } from "../../components/brand/DesaLogo";

export const LoginPage: React.FC = () => {
  const { session, loginWarga, quickLogin } = useAuth();
  const { desaSettings } = useDesaData();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const suratParam = searchParams.get("surat");
  const targetPortal = suratParam ? `/portal?surat=${encodeURIComponent(suratParam)}` : "/portal";

  const [nik, setNik] = useState("3204123456780001");
  const [pin, setPin] = useState("123456");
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
    <div className="min-h-[calc(100vh-180px)] bg-desa-blueLight/70 py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white rounded-card border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-br from-desa-blueDeep to-desa-blue text-white p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="pb-4 border-b border-white/15">
              <DesaLogo variant="light" size="lg" />
            </div>
            <span className="inline-block bg-desa-orange text-white text-xs font-bold uppercase px-3 py-1 rounded">
              Layanan Mandiri Warga
            </span>
            <h1 className="font-heading text-3xl leading-tight font-bold">
              Portal Warga {desaSettings.namaDesa}
            </h1>
            <p className="text-blue-100 text-sm leading-relaxed">
              Masuk menggunakan NIK dan PIN untuk mengajukan surat keterangan secara daring, memantau progres pengajuan, cek bantuan sosial, dan mengakses Kartu Keluarga Digital.
            </p>
          </div>

          <div className="bg-slate-950/30 border border-white/15 p-4 rounded-card text-xs space-y-1.5">
            <p className="font-bold text-amber-300">Akun Demo Warga:</p>
            <p>NIK: <span className="font-mono font-semibold">3204123456780001</span></p>
            <p>PIN: <span className="font-mono font-semibold">123456</span></p>
            <button
              type="button"
              onClick={() => {
                quickLogin("warga");
                navigate(targetPortal);
              }}
              className="mt-2 inline-block bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold px-3 py-1.5 rounded-lg transition"
            >
              1-Klik Masuk Sebagai Warga
            </button>
          </div>
        </div>

        <div className="p-8 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-desa-dark">Identitas Warga</h2>
            <p className="text-sm text-slate-600">Masukkan 16 digit NIK sesuai KTP Elektronik Anda.</p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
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
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-desa-blue font-mono text-sm"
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
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-desa-blue font-mono text-sm"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-desa-orange hover:bg-desa-orangeBright text-white font-semibold py-3 rounded-lg transition"
            >
              Masuk ke Portal Warga
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
