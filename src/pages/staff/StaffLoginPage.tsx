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
        <div className="bg-desa-laut p-6 text-white space-y-3 border-b-[3px] border-desa-orange">
          <DesaLogo variant="light" size="md" />
          <div className="pt-2 space-y-1">
            <h1 className="font-display text-2xl font-semibold">Masuk sebagai perangkat desa</h1>
            <p className="text-sm text-blue-50 leading-relaxed">
              Gunakan akun yang terdaftar sesuai jabatan Anda.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div role="alert" className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-xs">
              {errorMsg}
            </div>
          )}

          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-desa-dark mb-1">
              Username
            </label>
            <input
              type="text"
              id="username" autoComplete="username" value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username akun"
              className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-base focus:outline-desa-blue"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-desa-dark mb-1">Kata Sandi</label>
            <input
              type="password"
              id="password" autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-base focus:outline-desa-blue"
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
            <span className="text-slate-500">Akses Internal Pemerintah Desa</span>
            <Link to="/" className="text-desa-blue hover:underline font-medium">
              ← Website Publik
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
