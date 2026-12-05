import React, { createContext, useContext, useState } from "react";
import { AuthSession, UserRole } from "../types/desa";
import { demoWargaUsers, demoStaffUsers } from "../data/mockData";

interface AuthContextType {
  session: AuthSession | null;
  loginWarga: (nik: string, pin: string) => { ok: boolean; message?: string };
  loginStaff: (username: string, password: string) => { ok: boolean; message?: string };
  quickLogin: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const SESSION_KEY = "desa_digital_auth_session_v4";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? (JSON.parse(saved) as AuthSession) : null;
    } catch {
      return null;
    }
  });

  const saveSession = (next: AuthSession | null) => {
    setSession(next);
    if (next) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  };

  const loginWarga = (nik: string, pin: string) => {
    const found = demoWargaUsers.find((u) => u.profile.nik === nik.trim() && u.pin === pin.trim());
    if (!found) {
      return {
        ok: false,
        message: "NIK atau PIN salah. Demo Warga: NIK 3204123456780001 | PIN 123456",
      };
    }
    saveSession({ role: "warga", warga: found.profile });
    return { ok: true };
  };

  const loginStaff = (username: string, password: string) => {
    const found = demoStaffUsers.find(
      (s) =>
        s.profile.username.toLowerCase() === username.trim().toLowerCase() &&
        s.password === password.trim()
    );
    if (!found) {
      return {
        ok: false,
        message: "Username atau kata sandi perangkat desa tidak valid.",
      };
    }
    saveSession({ role: found.profile.role, staff: found.profile });
    return { ok: true };
  };

  const quickLogin = (role: UserRole) => {
    if (role === "warga") {
      saveSession({ role: "warga", warga: demoWargaUsers[0].profile });
      return;
    }
    const staffUser = demoStaffUsers.find((s) => s.profile.role === role);
    if (staffUser) {
      saveSession({ role: staffUser.profile.role, staff: staffUser.profile });
    }
  };

  const logout = () => saveSession(null);

  return (
    <AuthContext.Provider value={{ session, loginWarga, loginStaff, quickLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
