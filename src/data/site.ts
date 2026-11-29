/**
 * Identitas & kontak dusun.
 * Teks dalam [kurung siku] masih placeholder dari desain — ganti dengan data asli.
 */
export const site = {
  nama: 'Dukuh Susukan 1',
  namaDusun: 'Dusun Susukan 1',
  kelurahan: 'Kelurahan Margokaton',
  desa: 'Desa [Nama Desa]',
  tahun: 2026,
  deskripsi:
    'Website resmi Dusun Susukan 1 — pusat informasi profil, data warga, potensi, dan kegiatan dusun.',
  kampusKKN: 'Tim KKN [Nama Kampus]',
  kontak: {
    alamat: 'Rumah Kadus, RT 01, Susukan 1',
    telepon: '0812-xxxx-xxxx',
    /** Nomor WhatsApp Kepala Dusun (format bebas: 0812..., +62812...). Kosong = buka wa.me tanpa nomor. */
    whatsapp: '',
    email: 'dusunsusukan1@gmail.com',
    jamLayanan: 'Senin–Sabtu, 08.00–16.00',
  },
  sosial: {
    instagram: '#',
    youtube: '#',
  },
  kepalaDusun: {
    nama: '[Nama Kepala Dusun]',
    /** Isi path foto, mis. '/images/kepala-dusun.jpg' (taruh file di folder public/images). */
    foto: '',
  },
  /** Website resmi desa (APBDes, PPID, surat resmi). */
  websiteDesa: '#',
  /** URL embed Google My Maps (Bagikan > Sematkan peta > ambil src iframe). Kosong = tampil placeholder. */
  mapsEmbedUrl: '',
  /** Foto latar hero beranda, mis. '/images/hero.jpg'. Kosong = latar hijau polos. */
  heroFoto: '',
}

export const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profil' },
  { label: 'Data Penduduk', to: '/data-penduduk' },
  { label: 'Potensi & UMKM', to: '/potensi' },
  { label: 'Peta', to: '/peta' },
  { label: 'Kabar Dusun', to: '/kabar' },
  { label: 'Kontak', to: '/kontak' },
] as const
