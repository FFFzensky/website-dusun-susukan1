/**
 * Data contoh berita & produk UMKM (dipakai sampai database diisi).
 * Diubah lewat panel admin → Berita / Produk UMKM.
 */

export type Berita = {
  id: string
  judul: string
  ringkasan: string
  isi: string
  kategori: string
  tanggal: string // YYYY-MM-DD
  foto?: string
  status: 'Terbit' | 'Draf'
  penulis: string
  /** Tampil sebagai berita sorotan di halaman Kabar Dusun */
  sorotan?: boolean
}

export type Produk = {
  id: string
  nama: string
  kategori: string
  pemilik: string
  rt: string
  harga: number
  /** true = tampil "Mulai RpX" (untuk jasa) */
  hargaMulai?: boolean
  whatsapp: string
  deskripsi: string
  foto?: string
  /** true = tampil di website */
  aktif: boolean
  /** true = baru didaftarkan, menunggu dicek admin */
  menunggu?: boolean
}

export const kategoriBerita = ['Kegiatan', 'Pengumuman', 'Kesehatan', 'UMKM', 'Pertanian'] as const
export const kategoriProduk = ['Makanan', 'Minuman', 'Kerajinan', 'Pertanian', 'Jasa'] as const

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
  { id: 'p1', nama: 'Keripik singkong', kategori: 'Makanan', pemilik: '[Nama Pemilik]', rt: 'RT 02', harga: 15000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p2', nama: 'Gula aren cetak', kategori: 'Makanan', pemilik: '[Nama Pemilik]', rt: 'RT 01', harga: 25000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p3', nama: 'Tas anyaman bambu', kategori: 'Kerajinan', pemilik: '[Nama Pemilik]', rt: 'RT 03', harga: 45000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p4', nama: 'Madu hutan', kategori: 'Makanan', pemilik: '[Nama Pemilik]', rt: 'RT 04', harga: 70000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p5', nama: 'Peyek kacang', kategori: 'Makanan', pemilik: '[Nama Pemilik]', rt: 'RT 02', harga: 12000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p6', nama: 'Wedang jahe instan', kategori: 'Minuman', pemilik: '[Nama Pemilik]', rt: 'RT 01', harga: 18000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p7', nama: 'Tampah bambu', kategori: 'Kerajinan', pemilik: '[Nama Pemilik]', rt: 'RT 03', harga: 30000, whatsapp: '', deskripsi: '', aktif: true },
  { id: 'p8', nama: 'Jasa jahit', kategori: 'Jasa', pemilik: '[Nama Pemilik]', rt: 'RT 04', harga: 20000, hargaMulai: true, whatsapp: '', deskripsi: '', aktif: true },
]
