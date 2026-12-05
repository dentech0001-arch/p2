import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ALL_STAFF_ROLES, STAFF_DASHBOARD_PATH } from "../../config/staffRoles";
import { DesaLogo } from "../../components/brand/DesaLogo";

export const StaffLoginPage: React.FC = () => {
  const { session, loginStaff, quickLogin } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (session && session.role !== "warga" && session.staff) {
    return <Navigate to={STAFF_DASHBOARD_PATH} replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const res = loginStaff(username, password);
    if (res.ok) navigate(STAFF_DASHBOARD_PATH);
    else setErrorMsg(res.message || "Login gagal.");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="max-w-4xl w-full grid md:grid-cols-12 bg-white rounded-card shadow-xl overflow-hidden border border-slate-800">
        {/* Form Login Tunggal */}
        <div className="md:col-span-6 flex flex-col justify-between">
          <div className="bg-slate-900 p-6 text-white space-y-3 border-b-4 border-desa-orange">
            <DesaLogo variant="light" size="md" />
            <div className="pt-2 space-y-1">
              <h1 className="font-heading text-xl font-bold">Login Portal Perangkat Desa</h1>
              <p className="text-xs text-slate-300 leading-relaxed">
                Masuk dengan akun jabatan masing-masing. Menu dan hak akses CMS akan menyesuaikan secara otomatis.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1 flex flex-col justify-center">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-desa-dark mb-1">
                Username Perangkat
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: kades / sekdes / kaur_keuangan"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm focus:outline-desa-blue"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-desa-dark mb-1">Kata Sandi</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-sm focus:outline-desa-blue"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-desa-blue hover:bg-desa-blueDeep text-white font-semibold py-2.5 rounded-lg text-sm transition"
            >
              Masuk ke CMS Desa
            </button>

            <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-400">Portal Internal</span>
              <Link to="/" className="text-desa-blue hover:underline font-medium">
                ← Kembali ke Website Publik
              </Link>
            </div>
          </form>
        </div>

        {/* Daftar Akun Demo Sesuai Jabatan */}
        <div className="md:col-span-6 bg-slate-50 border-t md:border-t-0 md:border-l border-slate-200 p-6 space-y-3">
          <div className="space-y-0.5">
            <p className="text-xs font-bold uppercase text-desa-orange">Akun Uji Coba Jabatan</p>
            <p className="text-xs text-slate-600">
              Password semua akun demo: <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-slate-200">123456</code>
            </p>
          </div>

          <div className="divide-y divide-slate-200 bg-white rounded-lg border border-slate-200 overflow-hidden">
            {ALL_STAFF_ROLES.map((cfg) => (
              <div
                key={cfg.role}
                className="px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-desa-dark truncate">{cfg.label}</p>
                  <p className="text-[11px] font-mono text-slate-500">
                    user: {cfg.demoUsername}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setUsername(cfg.demoUsername);
                      setPassword("123456");
                      setErrorMsg("");
                    }}
                    className="text-[11px] font-semibold text-slate-600 hover:text-desa-dark px-2 py-1 rounded border border-slate-200 bg-white"
                  >
                    Isi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      quickLogin(cfg.role);
                      navigate(STAFF_DASHBOARD_PATH);
                    }}
                    className="text-[11px] font-semibold text-white bg-desa-orange hover:bg-desa-orangeBright px-2.5 py-1 rounded transition"
                  >
                    Masuk
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
