import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './lib/theme'
import { PublicLayout } from './components/layout/PublicLayout'
import { AdminLayout } from './components/admin/AdminLayout'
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
import Login from './pages/admin/Login'
import Dasbor from './pages/admin/Dasbor'
import KelolaBerita from './pages/admin/KelolaBerita'
import TulisBerita from './pages/admin/TulisBerita'
import KelolaUMKM from './pages/admin/KelolaUMKM'
import PendudukAdmin from './pages/admin/PendudukAdmin'
import Pesan from './pages/admin/Pesan'
import Pengaturan from './pages/admin/Pengaturan'
import Segera from './pages/admin/Segera'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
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
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dasbor />} />
            <Route path="berita" element={<KelolaBerita />} />
            <Route path="berita/tulis" element={<TulisBerita />} />
            <Route path="berita/:id" element={<TulisBerita />} />
            <Route path="umkm" element={<KelolaUMKM />} />
            <Route path="penduduk" element={<PendudukAdmin />} />
            <Route path="pesan" element={<Pesan />} />
            <Route path="pengaturan" element={<Pengaturan />} />
            <Route
              path="potensi"
              element={<Segera title="Potensi" file="src/data/content.ts" isi="daftar potensi (potensiUnggulan, potensiLain, potensi)" />}
            />
            <Route
              path="galeri"
              element={<Segera title="Galeri" file="src/data/content.ts" isi="foto galeri dan album (galeriBeranda, album)" />}
            />
            <Route
              path="pengurus"
              element={<Segera title="Pengurus" file="src/data/content.ts dan src/pages/public/Profil.tsx" isi="nama & foto pengurus (pengurus, struktur)" />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
