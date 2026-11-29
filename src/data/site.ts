/** Menu utama website publik. Identitas & kontak dusun ada di database (admin → Pengaturan). */
export const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profil' },
  { label: 'Data Penduduk', to: '/data-penduduk' },
  { label: 'Potensi & UMKM', to: '/potensi' },
  { label: 'Peta', to: '/peta' },
  { label: 'Kabar Dusun', to: '/kabar' },
  { label: 'Kontak', to: '/kontak' },
] as const
