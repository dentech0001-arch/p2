import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { STAFF_DASHBOARD_PATH } from "../../config/staffRoles";
import { DesaLogo } from "../../components/brand/DesaLogo";

export const StaffLoginPage: React.FC = () => {
  const { session, loginStaff } = useAuth();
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
    <div className="min-h-screen bg-desa-canvas flex items-center justify-center px-4 py-10">
      <div className="max-w-md w-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs">
        <div className="bg-desa-dark p-6 text-white space-y-3 border-b-2 border-desa-blue">
          <DesaLogo variant="light" size="md" />
          <div className="pt-2 space-y-1">
            <h1 className="font-heading text-lg font-bold">Portal Administrasi Perangkat Desa</h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Masuk menggunakan akun perangkat desa yang terdaftar. Menu sistem menyesuaikan kewenangan jabatan.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-xs">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-desa-dark mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username akun"
              className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-desa-blue"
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
              className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-desa-blue"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-desa-blue hover:bg-desa-blueDeep text-white font-semibold py-2.5 rounded-md text-sm transition"
          >
            Masuk ke Sistem
          </button>

          <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400">Akses Internal Pemerintah Desa</span>
            <Link to="/" className="text-desa-blue hover:underline font-medium">
              ← Website Publik
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
