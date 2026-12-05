import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { DesaDataProvider, useDesaData } from "./context/DesaDataContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { FloatingWA } from "./components/layout/FloatingWA";
import { BerandaPage } from "./pages/beranda";
import { ProfilLembagaPage } from "./pages/profil";
import { DetailLembagaPage } from "./pages/profil/DetailLembagaPage";
import { DataTransparansiPage } from "./pages/data";
import { LayananRegulasiPage } from "./pages/layanan";
import { BeritaInformasiPage } from "./pages/berita";
import { DetailBeritaPage } from "./pages/berita/DetailBeritaPage";
import { PotensiLapakPage } from "./pages/potensi";
import { LoginPage } from "./pages/login";
import { PortalWargaPage } from "./pages/portal";
import { StaffLoginPage } from "./pages/staff/StaffLoginPage";
import { AdminDashboardShell, CmsPermissionGuard } from "./pages/admin/AdminLayout";
import { CmsRingkasanView } from "./pages/admin/views/CmsRingkasanView";
import { CrudTampilanView } from "./pages/admin/views/CrudTampilanView";
import { CrudSuratView } from "./pages/admin/views/CrudSuratView";
import { CrudPendudukView } from "./pages/admin/views/CrudPendudukView";
import { CrudBansosView } from "./pages/admin/views/CrudBansosView";
import { CrudBeritaView } from "./pages/admin/views/CrudBeritaView";
import { CrudPengumumanView } from "./pages/admin/views/CrudPengumumanView";
import { CrudUmkmView } from "./pages/admin/views/CrudUmkmView";
import { CrudHukumView } from "./pages/admin/views/CrudHukumView";
import { CrudLembagaView } from "./pages/admin/views/CrudLembagaView";
import { CrudAnggaranView } from "./pages/admin/views/CrudAnggaranView";
import { ExportDataView } from "./pages/admin/views/ExportDataView";

const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { desaSettings } = useDesaData();

  useEffect(() => {
    document.title = `${desaSettings.namaDesa} — Portal Pemerintah & Layanan Desa`;
  }, [desaSettings.namaDesa]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const PublicLayout: React.FC = () => (
  <div className="min-h-screen bg-slate-50 font-sans text-desa-dark flex flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <FloatingWA />
  </div>
);

export function App() {
  return (
    <AuthProvider>
      <DesaDataProvider>
        <BrowserRouter>
          <RouteEffects />
          <Routes>
            {/* Rute Website Publik & Portal Warga */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<BerandaPage />} />
              <Route path="/profil" element={<ProfilLembagaPage />} />
              <Route path="/lembaga/:id" element={<DetailLembagaPage />} />
              <Route path="/data" element={<DataTransparansiPage />} />
              <Route path="/layanan" element={<LayananRegulasiPage />} />
              <Route path="/berita" element={<BeritaInformasiPage />} />
              <Route path="/berita/:id" element={<DetailBeritaPage />} />
              <Route path="/potensi" element={<PotensiLapakPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/portal" element={<PortalWargaPage />} />
            </Route>

            {/* Satu Portal Login & CMS Perangkat Desa (Hak Akses Otomatis Sesuai Akun) */}
            <Route path="/admin" element={<StaffLoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardShell />}>
              <Route index element={<CmsRingkasanView />} />
              <Route
                path="tampilan"
                element={
                  <CmsPermissionGuard menu="tampilan">
                    <CrudTampilanView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="surat"
                element={
                  <CmsPermissionGuard menu="surat">
                    <CrudSuratView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="penduduk"
                element={
                  <CmsPermissionGuard menu="penduduk">
                    <CrudPendudukView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="bansos"
                element={
                  <CmsPermissionGuard menu="bansos">
                    <CrudBansosView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="berita"
                element={
                  <CmsPermissionGuard menu="berita">
                    <CrudBeritaView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="pengumuman"
                element={
                  <CmsPermissionGuard menu="pengumuman">
                    <CrudPengumumanView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="umkm"
                element={
                  <CmsPermissionGuard menu="umkm">
                    <CrudUmkmView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="hukum"
                element={
                  <CmsPermissionGuard menu="hukum">
                    <CrudHukumView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="lembaga"
                element={
                  <CmsPermissionGuard menu="lembaga">
                    <CrudLembagaView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="anggaran"
                element={
                  <CmsPermissionGuard menu="anggaran">
                    <CrudAnggaranView />
                  </CmsPermissionGuard>
                }
              />
              <Route
                path="ekspor"
                element={
                  <CmsPermissionGuard menu="ekspor">
                    <ExportDataView />
                  </CmsPermissionGuard>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </DesaDataProvider>
    </AuthProvider>
  );
}

export default App;
