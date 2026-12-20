import React, { createContext, useContext, useState } from "react";
import { AuthSession } from "../types/desa";
import { demoWargaUsers, demoStaffUsers } from "../data/mockData";

interface AuthContextType {
  session: AuthSession | null;
  loginWarga: (nik: string, pin: string) => { ok: boolean; message?: string };
  loginStaff: (username: string, password: string) => { ok: boolean; message?: string };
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
        message: "NIK atau PIN tidak sesuai. Silakan periksa kembali atau hubungi kantor desa.",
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
        message: "Username atau kata sandi tidak sesuai.",
      };
    }
    saveSession({ role: found.profile.role, staff: found.profile });
    return { ok: true };
  };

  const logout = () => saveSession(null);

  return (
    <AuthContext.Provider value={{ session, loginWarga, loginStaff, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
