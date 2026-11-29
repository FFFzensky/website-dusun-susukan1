/**
 * Konten halaman yang bisa diubah dari panel admin.
 * Nilai di file ini adalah DATA CONTOH dari desain Figma — dipakai selama
 * dokumen di database belum diisi. Teks dalam [kurung siku] masih placeholder.
 */

/* ------------------------------ Situs ------------------------------ */

export type NomorPenting = { nama: string; nomor: string }

export type Situs = {
  nama: string
  namaDusun: string
  kelurahan: string
  desa: string
  deskripsi: string
  kampusKKN: string
  kontak: {
    alamat: string
    alamatLengkap: string
    telepon: string
    /** Nomor WhatsApp Kepala Dusun (0812…/+62812…). Kosong = buka wa.me tanpa nomor. */
    whatsapp: string
    email: string
    jamLayanan: string
    jamLayananCatatan: string
  }
  sosial: { instagram: string; youtube: string }
  kepalaDusun: { nama: string; foto: string; kutipan: string; sambutan: string }
  /** Foto latar hero beranda. Kosong = latar hijau polos. */
  heroFoto: string
  websiteDesa: string
  nomorPenting: NomorPenting[]
  langkahSurat: string[]
}

export const seedSitus: Situs = {
  nama: 'Dukuh Susukan 1',
  namaDusun: 'Dusun Susukan 1',
  kelurahan: 'Kelurahan Margokaton',
  desa: 'Desa [Nama Desa]',
  deskripsi: 'Website resmi Dusun Susukan 1 — pusat informasi profil, data warga, potensi, dan kegiatan dusun.',
  kampusKKN: 'Tim KKN [Nama Kampus]',
  kontak: {
    alamat: 'Rumah Kadus, RT 01, Susukan 1',
    alamatLengkap: 'Rumah Kepala Dusun, RT 01, Dusun Susukan 1, Desa [Nama Desa].',
    telepon: '0812-xxxx-xxxx',
    whatsapp: '',
    email: 'dusunsusukan1@gmail.com',
    jamLayanan: 'Senin–Sabtu, 08.00–16.00',
    jamLayananCatatan: 'Minggu & hari libur tutup.',
  },
  sosial: { instagram: '', youtube: '' },
  kepalaDusun: {
    nama: '[Nama Kepala Dusun]',
    foto: '',
    kutipan:
      'Website ini kami hadirkan agar siapa pun dapat mengenal Susukan 1 — tanahnya, warganya, dan semangat gotong royongnya.',
    sambutan:
      'Melalui website ini kami ingin memperkenalkan potensi dusun, mempermudah warga mendapatkan informasi, dan mendukung produk UMKM warga. Terima kasih kepada tim KKN yang telah membantu mewujudkannya.',
  },
  heroFoto: '',
  websiteDesa: '',
  nomorPenting: [
    { nama: 'Puskesmas [Kecamatan]', nomor: '(0xxx) xxx-xxx' },
    { nama: 'Bidan desa', nomor: '0812-xxxx-xxxx' },
    { nama: 'Kantor desa', nomor: '(0xxx) xxx-xxx' },
    { nama: 'Polisi', nomor: '110' },
    { nama: 'Pemadam kebakaran', nomor: '113' },
  ],
  langkahSurat: [
    'Siapkan fotokopi KTP dan KK.',
    'Minta surat pengantar ke Ketua RT.',
    'Bawa ke Kepala Dusun untuk tanda tangan.',
    'Lanjutkan ke kantor desa untuk surat resmi.',
  ],
}

/* ------------------------------ Profil ----------------------------- */

export type Orang = { nama: string; jabatan: string; foto: string }
export type Lembaga = { nama: string; keterangan: string; ikon: 'heart' | 'users' | 'sprout' | 'home' | 'graduation' | 'store' }

export type Profil = {
  sejarah: { paragraf: string[]; timeline: { tahun: string; peristiwa: string }[]; foto: string }
  visi: string
  visiCatatan: string
  misi: string[]
  geografis: {
    luas: string
    ketinggian: string
    jarakKantorDesa: string
    batas: { arah: string; wilayah: string }[]
    fotoPeta: string
  }
  periode: string
  struktur: { kadus: Orang; rw: Orang; rt: Orang[] }
  /** Kartu "Mereka yang melayani" di Beranda. */
  pengurusBeranda: Orang[]
  lembaga: Lembaga[]
}

export const seedProfil: Profil = {
  sejarah: {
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
  },
  visi: 'Terwujudnya Dusun Susukan 1 yang guyub, mandiri, dan sejahtera berlandaskan gotong royong.',
  visiCatatan: '[Sesuaikan dengan visi resmi dusun/desa]',
  misi: [
    'Menguatkan gotong royong dan kerukunan antarwarga.',
    'Meningkatkan hasil pertanian dan peternakan warga.',
    'Mengembangkan UMKM dan pemasaran produk dusun.',
    'Meningkatkan layanan kesehatan ibu, anak, dan lansia.',
    'Membuka informasi dusun secara terbuka dan mudah diakses.',
  ],
  geografis: {
    luas: '48 ha',
    ketinggian: '±120',
    jarakKantorDesa: '1,2 km',
    batas: [
      { arah: 'Utara', wilayah: '[Dusun/Desa]' },
      { arah: 'Timur', wilayah: '[Dusun/Desa]' },
      { arah: 'Selatan', wilayah: '[Dusun/Desa]' },
      { arah: 'Barat', wilayah: '[Dusun/Desa]' },
    ],
    fotoPeta: '',
  },
  periode: '[tahun]',
  struktur: {
    kadus: { nama: '[Nama Kadus]', jabatan: 'Kepala Dusun', foto: '' },
    rw: { nama: '[Nama Ketua]', jabatan: 'Ketua RW', foto: '' },
    rt: [
      { nama: '[Nama Ketua]', jabatan: 'Ketua RT 01', foto: '' },
      { nama: '[Nama Ketua]', jabatan: 'Ketua RT 02', foto: '' },
      { nama: '[Nama Ketua]', jabatan: 'Ketua RT 03', foto: '' },
      { nama: '[Nama Ketua]', jabatan: 'Ketua RT 04', foto: '' },
    ],
  },
  pengurusBeranda: [
    { nama: '[Nama Kadus]', jabatan: 'Kepala Dusun', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RW', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 01', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua RT 02', foto: '' },
    { nama: '[Nama Ketua]', jabatan: 'Ketua PKK', foto: '' },
  ],
  lembaga: [
    { nama: 'PKK', keterangan: 'Arisan, pelatihan keterampilan, dan kerajinan ibu-ibu. Ketua: [Nama].', ikon: 'heart' },
    { nama: 'Karang Taruna', keterangan: 'Kegiatan pemuda, olahraga, dan acara 17 Agustus. Ketua: [Nama].', ikon: 'users' },
    { nama: 'Posyandu', keterangan: 'Penimbangan balita dan cek lansia setiap bulan. Kader: [Nama].', ikon: 'heart' },
    { nama: 'Kelompok Tani', keterangan: 'Pengelolaan irigasi, pupuk, dan jadwal tanam. Ketua: [Nama].', ikon: 'sprout' },
  ],
}

/* ------------------------------ Potensi ---------------------------- */

export type ItemPotensi = { judul: string; deskripsi: string; fotoLabel: string; foto: string }

export type PotensiDoc = {
  unggulan: {
    kategori: string
    judul: string
    aksen: string
    deskripsi: string
    fakta: { nilai: string; label: string }[]
    fotoLabel: string
    foto: string
    /** Versi kartu kecil di Beranda */
    kartuJudul: string
    kartuDeskripsi: string
  }
  daftar: ItemPotensi[]
}

export const seedPotensi: PotensiDoc = {
  unggulan: {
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
    kartuJudul: 'Pertanian padi',
    kartuDeskripsi: 'Hamparan sawah irigasi dengan panen dua kali setahun.',
  },
  daftar: [
    { judul: 'Peternakan kambing', deskripsi: 'Kelompok ternak warga dengan pakan dari kebun sendiri.', fotoLabel: 'Foto peternakan kambing', foto: '' },
    { judul: 'Kerajinan anyaman', deskripsi: 'Anyaman bambu buatan ibu-ibu PKK untuk rumah tangga.', fotoLabel: 'Foto kerajinan anyaman', foto: '' },
    { judul: 'Kebun aren', deskripsi: 'Pohon aren yang diolah menjadi gula cetak khas Susukan.', fotoLabel: 'Foto kebun aren', foto: '' },
  ],
}

/* ------------------------------ Kegiatan --------------------------- */

export type Agenda = { tanggal: string; judul: string; jam: string; tempat: string; kategori: string }
export type Album = { judul: string; jumlah: number; sampul: string; link: string }
export type FotoGaleri = { label: string; foto: string }

export type Kegiatan = { galeriBeranda: FotoGaleri[]; album: Album[]; agenda: Agenda[] }

export const seedKegiatan: Kegiatan = {
  galeriBeranda: [
    { label: 'Panen raya 2026', foto: '' },
    { label: 'Posyandu', foto: '' },
    { label: 'Pengajian', foto: '' },
    { label: 'Kerja bakti', foto: '' },
  ],
  album: [
    { judul: 'Panen raya', jumlah: 24, sampul: '', link: '' },
    { judul: '17 Agustus', jumlah: 36, sampul: '', link: '' },
    { judul: 'Posyandu', jumlah: 12, sampul: '', link: '' },
    { judul: 'Pelatihan UMKM', jumlah: 18, sampul: '', link: '' },
  ],
  agenda: [
    { tanggal: '2026-11-15', judul: 'Posyandu balita & lansia', jam: '08.00', tempat: 'Rumah Kadus', kategori: 'Kesehatan' },
    { tanggal: '2026-11-17', judul: 'Kerja bakti RT 01–02', jam: '07.00', tempat: 'Jalan utama dusun', kategori: 'Kegiatan' },
    { tanggal: '2026-11-22', judul: 'Rapat kelompok tani', jam: '19.30', tempat: 'Balai dusun', kategori: 'Pertanian' },
    { tanggal: '2026-11-29', judul: 'Pengajian akbar', jam: '19.00', tempat: 'Masjid Al-Ikhlas', kategori: 'Kegiatan' },
  ],
}

/* ------------------------------ Peta ------------------------------- */

export const kategoriPeta = ['Ibadah', 'Pendidikan', 'Kesehatan', 'UMKM', 'Pengurus', 'Fasilitas umum'] as const

export type Titik = {
  nama: string
  /** Label pendek di peta pratinjau */
  label: string
  kategori: string
  rt: string
  /** Posisi label (persen) pada peta pratinjau, dipakai selama Google My Maps belum dipasang */
  x: number
  y: number
  /** Link Google Maps tempat ini (opsional) */
  gmaps: string
}

export type Peta = {
  /** URL embed Google My Maps (Bagikan → Sematkan peta → ambil src iframe) */
  embedUrl: string
  titik: Titik[]
}

export const seedPeta: Peta = {
  embedUrl: '',
  titik: [
    { nama: 'Masjid Al-Ikhlas', label: 'Masjid Al-Ikhlas', kategori: 'Ibadah', rt: 'RT 01', x: 18, y: 30, gmaps: '' },
    { nama: 'Posyandu Melati', label: 'Posyandu', kategori: 'Kesehatan', rt: 'RT 02', x: 53, y: 22, gmaps: '' },
    { nama: 'SD Negeri [Nama]', label: 'SD Negeri', kategori: 'Pendidikan', rt: 'RT 03', x: 30, y: 62, gmaps: '' },
    { nama: 'Rumah Kepala Dusun', label: 'Rumah Kadus', kategori: 'Pengurus', rt: 'RT 01', x: 63, y: 56, gmaps: '' },
    { nama: 'Warung Keripik Bu Sri', label: 'Warung UMKM', kategori: 'UMKM', rt: 'RT 02', x: 70, y: 34, gmaps: '' },
    { nama: 'Balai Dusun', label: 'Balai Dusun', kategori: 'Fasilitas umum', rt: 'RT 02', x: 42, y: 44, gmaps: '' },
  ],
}
