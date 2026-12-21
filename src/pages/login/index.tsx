import React, { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDesaData } from "../../context/DesaDataContext";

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
    <div className="min-h-[calc(100vh-180px)] py-8 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="hidden md:flex flex-col justify-between bg-desa-laut text-white">
          <div className="p-9">
            <p className="font-semibold text-sm">{desaSettings.namaDesa}</p>
            <p className="font-display text-4xl font-semibold mt-4">Layanan warga</p>
            <p className="mt-3 text-blue-50 leading-relaxed">
              Ajukan dan lacak surat, cek bantuan sosial, atau lihat data keluarga Anda.
            </p>
          </div>
          <img src="/bentang-desa.svg" alt="" className="w-full" />
        </div>
        <div className="p-5 sm:p-9 space-y-5">
          <h1 className="font-display text-2xl font-semibold">Masuk ke Portal Warga</h1>

          {errorMsg && (
            <div role="alert" className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nik" className="block text-sm font-semibold text-desa-dark mb-1">
                Nomor Induk Kependudukan (NIK)
              </label>
              <input
                type="text"
                maxLength={16}
                id="nik" inputMode="numeric" autoComplete="username" value={nik}
                onChange={(e) => setNik(e.target.value)}
                placeholder="Masukkan 16 digit NIK"
                className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-desa-blue text-base"
                required
              />
            </div>

            <div>
              <label htmlFor="pin" className="block text-sm font-semibold text-desa-dark mb-1">
                PIN Keamanan (6 Digit)
              </label>
              <input
                type="password"
                maxLength={6}
                id="pin" inputMode="numeric" autoComplete="current-password" value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Masukkan 6 digit PIN"
                className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-desa-blue text-base"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-desa-blue hover:bg-desa-blueDeep text-white font-semibold py-2.5 rounded-md text-sm transition"
            >
              Masuk
            </button>
          </form>
          <p className="text-sm text-slate-600">Belum punya PIN atau lupa PIN? Hubungi petugas di{" "}
            <a className="text-desa-blue font-semibold hover:underline" href={`tel:${desaSettings.noHotlineDisplay.replace(/[^+0-9]/g, "")}`}>
              {desaSettings.noHotlineDisplay}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};
