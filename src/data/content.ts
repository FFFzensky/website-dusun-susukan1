/**
 * Konten contoh dari desain Figma. Semua angka/nama di sini masih contoh —
 * ganti dengan data asli dari Kadus/RT. Berita, produk UMKM, dan data penduduk
 * juga bisa diubah lewat halaman admin (/admin).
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

export const agenda = [
  { tanggal: '2026-11-15', judul: 'Posyandu balita & lansia', jam: '08.00', tempat: 'Rumah Kadus', kategori: 'Kesehatan' },
  { tanggal: '2026-11-17', judul: 'Kerja bakti RT 01–02', jam: '07.00', tempat: 'Jalan utama dusun', kategori: 'Kegiatan' },
  { tanggal: '2026-11-22', judul: 'Rapat kelompok tani', jam: '19.30', tempat: 'Balai dusun', kategori: 'Pertanian' },
  { tanggal: '2026-11-29', judul: 'Pengajian akbar', jam: '19.00', tempat: 'Masjid Al-Ikhlas', kategori: 'Kegiatan' },
]

/** Album foto. `sampul` = path foto sampul, `link` = link album (mis. Google Photos). */
export const album = [
  { judul: 'Panen raya', jumlah: 24, sampul: '', link: '' },
  { judul: '17 Agustus', jumlah: 36, sampul: '', link: '' },
  { judul: 'Posyandu', jumlah: 12, sampul: '', link: '' },
  { judul: 'Pelatihan UMKM', jumlah: 18, sampul: '', link: '' },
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

/** Potensi unggulan (kartu besar di halaman Potensi & UMKM). */
export const potensiUnggulan = {
  kategori: 'Pertanian',
  judul: 'Sawah',
  aksen: 'irigasi',
  deskripsi:
    'Sebagian besar warga Susukan 1 adalah petani padi. Saluran irigasi yang mengalir sepanjang tahun memungkinkan panen dua kali setahun.',
  fakta: [
    { nilai: '±40 ha', label: 'Luas sawah' },
    { nilai: '2×', label: 'Panen per tahun' },
    { nilai: '3', label: 'Kelompok tani' },
  ],
  fotoLabel: 'Foto hamparan sawah',
  foto: '',
}

/** Potensi lain di halaman Potensi & UMKM. */
export const potensiLain = [
  { judul: 'Peternakan kambing', deskripsi: 'Kelompok ternak warga dengan pakan dari kebun sendiri.', fotoLabel: 'Foto peternakan kambing', foto: '' },
  { judul: 'Kerajinan anyaman', deskripsi: 'Anyaman bambu buatan ibu-ibu PKK untuk rumah tangga.', fotoLabel: 'Foto kerajinan anyaman', foto: '' },
  { judul: 'Kebun aren', deskripsi: 'Pohon aren yang diolah menjadi gula cetak khas Susukan.', fotoLabel: 'Foto kebun aren', foto: '' },
]

/** Potensi yang tampil di Beranda. */
export const potensi = [
  {
    judul: 'Pertanian padi',
    deskripsi: 'Hamparan sawah irigasi dengan panen dua kali setahun.',
    fotoLabel: 'Foto pertanian padi',
    foto: '',
  },
  {
    judul: 'Peternakan kambing',
    deskripsi: 'Kelompok ternak warga dengan pakan dari kebun sendiri.',
    fotoLabel: 'Foto peternakan kambing',
    foto: '',
  },
  {
    judul: 'Kerajinan anyaman',
    deskripsi: 'Anyaman bambu buatan ibu-ibu PKK untuk rumah tangga.',
    fotoLabel: 'Foto kerajinan anyaman',
    foto: '',
  },
]

/** Pengurus dusun. Isi `foto` dengan path, mis. '/images/pengurus/kadus.jpg'. */
export const pengurus = [
  { nama: '[Nama Kadus]', jabatan: 'Kepala Dusun', foto: '' },
  { nama: '[Nama Ketua]', jabatan: 'Ketua RW', foto: '' },
  { nama: '[Nama Ketua]', jabatan: 'Ketua RT 01', foto: '' },
  { nama: '[Nama Ketua]', jabatan: 'Ketua RT 02', foto: '' },
  { nama: '[Nama Ketua]', jabatan: 'Ketua PKK', foto: '' },
]

export const galeriBeranda = [
  { label: 'Panen raya 2026', foto: '' },
  { label: 'Posyandu', foto: '' },
  { label: 'Pengajian', foto: '' },
  { label: 'Kerja bakti', foto: '' },
]

export const sejarah = {
  paragraf: [
    '[Tuliskan asal-usul nama Susukan di sini — misalnya dari kata "susukan" yang berarti saluran air, karena dusun ini dilalui saluran irigasi yang mengaliri sawah warga sejak masa lampau.]',
    '[Ceritakan tokoh pendiri, perkembangan dusun, dan peristiwa penting berdasarkan wawancara dengan sesepuh dan Kepala Dusun.]',
  ],
  timeline: [
    { tahun: '[Tahun]', peristiwa: 'Pembukaan lahan dan pemukiman pertama' },
    { tahun: '[Tahun]', peristiwa: 'Pembentukan Dusun Susukan 1' },
    { tahun: '2026', peristiwa: 'Peluncuran website dusun bersama tim KKN' },
  ],
  foto: '',
}

export const visi = '“Terwujudnya Dusun Susukan 1 yang guyub, mandiri, dan sejahtera berlandaskan gotong royong.”'
export const misi = [
  'Menguatkan gotong royong dan kerukunan antarwarga.',
  'Meningkatkan hasil pertanian dan peternakan warga.',
  'Mengembangkan UMKM dan pemasaran produk dusun.',
  'Meningkatkan layanan kesehatan ibu, anak, dan lansia.',
  'Membuka informasi dusun secara terbuka dan mudah diakses.',
]

export const geografis = {
  stats: [
    { nilai: '48 ha', label: 'Luas wilayah', icon: 'maximize' },
    { nilai: '4', label: 'Rukun tetangga', icon: 'grid' },
    { nilai: '±120', label: 'Mdpl (ketinggian)', icon: 'trending' },
    { nilai: '1,2 km', label: 'Ke kantor desa', icon: 'pin' },
  ],
  batas: [
    { arah: 'Utara', wilayah: '[Dusun/Desa]' },
    { arah: 'Timur', wilayah: '[Dusun/Desa]' },
    { arah: 'Selatan', wilayah: '[Dusun/Desa]' },
    { arah: 'Barat', wilayah: '[Dusun/Desa]' },
  ],
  fotoPeta: '',
}

/**
 * Tempat penting di peta.
 * x/y = posisi label dalam persen pada pratinjau peta (dipakai selama Google My Maps belum dipasang).
 * gmaps = link Google Maps tempat tsb (opsional).
 */
export const titikPeta = [
  { nama: 'Masjid Al-Ikhlas', label: 'Masjid Al-Ikhlas', kategori: 'Ibadah', rt: 'RT 01', x: 18, y: 30, gmaps: '' },
  { nama: 'Posyandu Melati', label: 'Posyandu', kategori: 'Kesehatan', rt: 'RT 02', x: 53, y: 22, gmaps: '' },
  { nama: 'SD Negeri [Nama]', label: 'SD Negeri', kategori: 'Pendidikan', rt: 'RT 03', x: 30, y: 62, gmaps: '' },
  { nama: 'Rumah Kepala Dusun', label: 'Rumah Kadus', kategori: 'Pengurus', rt: 'RT 01', x: 63, y: 56, gmaps: '' },
  { nama: 'Warung Keripik Bu Sri', label: 'Warung UMKM', kategori: 'UMKM', rt: 'RT 02', x: 70, y: 34, gmaps: '' },
  { nama: 'Balai Dusun', label: 'Balai Dusun', kategori: 'Fasilitas umum', rt: 'RT 02', x: 42, y: 44, gmaps: '' },
]

export const nomorPenting = [
  { nama: 'Puskesmas [Kecamatan]', nomor: '(0xxx) xxx-xxx' },
  { nama: 'Bidan desa', nomor: '0812-xxxx-xxxx' },
  { nama: 'Kantor desa', nomor: '(0xxx) xxx-xxx' },
  { nama: 'Polisi', nomor: '110' },
  { nama: 'Pemadam kebakaran', nomor: '113' },
]

export const langkahSurat = [
  'Siapkan fotokopi KTP dan KK.',
  'Minta surat pengantar ke Ketua RT.',
  'Bawa ke Kepala Dusun untuk tanda tangan.',
  'Lanjutkan ke kantor desa untuk surat resmi.',
]

export const kategoriPeta = ['Ibadah', 'Pendidikan', 'Kesehatan', 'UMKM', 'Pengurus', 'Fasilitas umum']
