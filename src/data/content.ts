/**
 * Data contoh berita & produk UMKM (dipakai sampai database diisi).
 * Diubah lewat panel admin → Berita / UMKM.
 */

export type FotoBerita = { foto: string; keterangan: string }

export type Berita = {
  id: string
  judul: string
  ringkasan: string
  isi: string
  kategori: string
  tanggal: string // YYYY-MM-DD
  foto?: string
  /** Keterangan di bawah foto utama */
  keteranganFoto?: string
  /** Foto tambahan di bawah isi berita */
  galeri?: FotoBerita[]
  status: 'Terbit' | 'Draf'
  penulis: string
  /** Tampil sebagai berita sorotan di halaman Kabar Dusun */
  sorotan?: boolean
}

/** UMKM warga: foto, nama toko/usaha, dan lokasinya di Google Maps. */
export type Produk = {
  id: string
  /** Nama toko / UMKM */
  nama: string
  /** Link lokasi di Google Maps */
  gmaps: string
  /** Foto toko / produk (id media atau URL) */
  foto?: string
  /** true = tampil di website */
  aktif: boolean
  /** true = baru didaftarkan, menunggu dicek admin */
  menunggu?: boolean
  /** Koordinat toko. Kosong = tidak tampil sebagai penanda di peta. */
  lat?: number
  lng?: number
}

export const kategoriBerita = ['Kegiatan', 'Pengumuman', 'Kesehatan', 'UMKM', 'Pertanian'] as const

const lengkapi = '\n\n[Lengkapi isi berita ini lewat halaman admin → Kelola Berita.]'

export const seedBerita: Berita[] = [
  {
    id: 'b1',
    judul: 'Kerja bakti akbar membersihkan saluran irigasi jelang musim tanam',
    ringkasan: 'Warga RT 01–04 bergotong royong menjelang musim tanam.',
    isi:
      'Lebih dari 80 warga dari empat RT turun bersama membersihkan saluran sepanjang 2 km. Kegiatan ditutup dengan makan siang bersama di balai dusun.' +
      lengkapi,
    kategori: 'Kegiatan',
    tanggal: '2026-10-12',
    status: 'Terbit',
    penulis: 'Admin',
    sorotan: true,
  },
  {
    id: 'b2',
    judul: 'Posyandu balita dan cek kesehatan lansia',
    ringkasan: 'Kader melayani penimbangan balita dan pemeriksaan lansia.',
    isi: 'Kader posyandu melayani penimbangan balita dan pemeriksaan kesehatan lansia.' + lengkapi,
    kategori: 'Kesehatan',
    tanggal: '2026-10-05',
    status: 'Terbit',
    penulis: 'Admin',
  },
  {
    id: 'b3',
    judul: 'Pelatihan pemasaran online untuk UMKM',
    ringkasan: 'Tim KKN mendampingi warga memotret produk dan berjualan daring.',
    isi: 'Tim KKN mendampingi warga memotret produk dan berjualan secara daring.' + lengkapi,
    kategori: 'UMKM',
    tanggal: '2026-09-28',
    status: 'Terbit',
    penulis: 'Admin',
  },
  {
    id: 'b4',
    judul: 'Panen raya padi di sawah RT 03',
    ringkasan: 'Hasil panen musim ini meningkat berkat perbaikan irigasi.',
    isi: 'Hasil panen musim ini meningkat berkat perbaikan irigasi.' + lengkapi,
    kategori: 'Pertanian',
    tanggal: '2026-09-20',
    status: 'Terbit',
    penulis: 'Admin',
  },
  {
    id: 'b5',
    judul: 'Pengajian rutin malam Jumat',
    ringkasan: 'Warga berkumpul di Masjid Al-Ikhlas untuk pengajian bersama.',
    isi: 'Warga berkumpul di Masjid Al-Ikhlas untuk pengajian bersama.' + lengkapi,
    kategori: 'Kegiatan',
    tanggal: '2026-09-14',
    status: 'Terbit',
    penulis: 'Admin',
  },
  {
    id: 'b6',
    judul: 'Jadwal pembagian pupuk bersubsidi',
    ringkasan: 'Kelompok tani membagikan pupuk sesuai daftar anggota.',
    isi: 'Kelompok tani membagikan pupuk sesuai daftar anggota.' + lengkapi,
    kategori: 'Pengumuman',
    tanggal: '2026-09-02',
    status: 'Terbit',
    penulis: 'Admin',
  },
  {
    id: 'b7',
    judul: 'Lomba 17 Agustus antar-RT',
    ringkasan: 'Karang Taruna menggelar lomba balap karung dan tarik tambang.',
    isi: 'Karang Taruna menggelar lomba balap karung dan tarik tambang.' + lengkapi,
    kategori: 'Kegiatan',
    tanggal: '2026-08-17',
    status: 'Terbit',
    penulis: 'Admin',
  },
]

export const seedProduk: Produk[] = [
  { id: 'p1', nama: '[Nama Toko / UMKM 1]', gmaps: '', aktif: true },
  { id: 'p2', nama: '[Nama Toko / UMKM 2]', gmaps: '', aktif: true },
  { id: 'p3', nama: '[Nama Toko / UMKM 3]', gmaps: '', aktif: true },
]
