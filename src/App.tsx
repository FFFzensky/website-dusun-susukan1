import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './lib/theme'
import { PublicLayout } from './components/layout/PublicLayout'
import Beranda from './pages/public/Beranda'
import Profil from './pages/public/Profil'
import DataPenduduk from './pages/public/DataPenduduk'
import Potensi from './pages/public/Potensi'
import Peta from './pages/public/Peta'
import Kabar from './pages/public/Kabar'
import KabarDetail from './pages/public/KabarDetail'
import Kontak from './pages/public/Kontak'
import Cari from './pages/public/Cari'
import NotFound from './pages/public/NotFound'
import { ErrorToast } from './components/ui/ErrorToast'

const Login = lazy(() => import('./pages/admin/Login'))
const Dasbor = lazy(() => import('./pages/admin/Dasbor'))
const KelolaBerita = lazy(() => import('./pages/admin/KelolaBerita'))
const TulisBerita = lazy(() => import('./pages/admin/TulisBerita'))
const KelolaUMKM = lazy(() => import('./pages/admin/KelolaUMKM'))
const PendudukAdmin = lazy(() => import('./pages/admin/PendudukAdmin'))
const Pesan = lazy(() => import('./pages/admin/Pesan'))
const Pengaturan = lazy(() => import('./pages/admin/Pengaturan'))
const EditProfil = lazy(() => import('./pages/admin/EditProfil'))
const EditPotensi = lazy(() => import('./pages/admin/EditPotensi'))
const EditGaleri = lazy(() => import('./pages/admin/EditGaleri'))
const EditPengurus = lazy(() => import('./pages/admin/EditPengurus'))
const KelolaAkun = lazy(() => import('./pages/admin/KelolaAkun'))
const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })))

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="flex min-h-dvh items-center justify-center bg-page text-body text-fg-secondary">Memuat…</div>}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Beranda />} />
            <Route path="profil" element={<Profil />} />
            <Route path="data-penduduk" element={<DataPenduduk />} />
            <Route path="potensi" element={<Potensi />} />
            <Route path="peta" element={<Peta />} />
            <Route path="kabar" element={<Kabar />} />
            <Route path="kabar/:id" element={<KabarDetail />} />
            <Route path="kontak" element={<Kontak />} />
            <Route path="cari" element={<Cari />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="admin/login" element={<Login />} />
          <Route path="login" element={<Navigate to="/admin/login" replace />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dasbor />} />
            <Route path="berita" element={<KelolaBerita />} />
            <Route path="berita/tulis" element={<TulisBerita />} />
            <Route path="berita/:id" element={<TulisBerita />} />
            <Route path="umkm" element={<KelolaUMKM />} />
            <Route path="penduduk" element={<PendudukAdmin />} />
            <Route path="pesan" element={<Pesan />} />
            <Route path="pengaturan" element={<Pengaturan />} />
            <Route path="profil" element={<EditProfil />} />
            <Route path="potensi" element={<EditPotensi />} />
            <Route path="galeri" element={<EditGaleri />} />
            <Route path="pengurus" element={<EditPengurus />} />
            <Route path="akun" element={<KelolaAkun />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
        </Suspense>
        <ErrorToast />
      </BrowserRouter>
    </ThemeProvider>
  )
}
