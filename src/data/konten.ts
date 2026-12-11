/**
 * Konten halaman yang bisa diubah dari panel admin.
 * Nilai di file ini adalah DATA CONTOH dari desain Figma — dipakai selama
 * dokumen di database belum diisi. Teks dalam [kurung siku] masih placeholder.
 */
import type { Koordinat } from '../lib/geo'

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
  deskripsi: 'Website resmi Dusun Susukan 1: profil, data warga, potensi, dan kegiatan dusun.',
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
      'Website ini kami hadirkan agar siapa pun dapat mengenal Susukan 1: tanahnya, warganya, dan semangat gotong royongnya.',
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
  struktur: { kadus: Orang; rw: Orang[]; rt: Orang[] }
  /** Kartu "Mereka yang melayani" di Beranda. */
  pengurusBeranda: Orang[]
  lembaga: Lembaga[]
}

/** Struktur pengurus menurut papan peta (foto diisi lewat admin). */
export const strukturPapan: { kadus: Orang; rw: Orang[]; rt: Orang[] } = {
  kadus: { nama: 'Saptono', jabatan: 'Kepala Dukuh', foto: '' },
  rw: [
    { nama: 'Suparyanto', jabatan: 'Kepala RW 1', foto: '' },
    { nama: 'Bairuni Widayana', jabatan: 'Kepala RW 2', foto: '' },
  ],
  rt: [
    { nama: 'Tarwadi', jabatan: 'Kepala RT 1', foto: '' },
    { nama: 'Kahana', jabatan: 'Kepala RT 2', foto: '' },
    { nama: 'Drs. Yunanta', jabatan: 'Kepala RT 3', foto: '' },
    { nama: 'Heri Paryanto', jabatan: 'Kepala RT 4', foto: '' },
    { nama: 'Witono', jabatan: 'Kepala RT 5', foto: '' },
  ],
}

/** Kartu "Mereka yang melayani" di Beranda, sesuai daftar dari pengurus dusun. */
export const pengurusPapan: Orang[] = [
  { nama: 'Witono', jabatan: 'Kepala RT 5', foto: '' },
  { nama: 'Heri Paryanto', jabatan: 'Kepala RT 4', foto: '' },
  { nama: 'Drs. Yunanta', jabatan: 'Kepala RT 3', foto: '' },
  { nama: 'Kahana', jabatan: 'Kepala RT 2', foto: '' },
  { nama: 'Maryoto', jabatan: 'LPM', foto: '' },
]

export const seedProfil: Profil = {
  sejarah: {
    paragraf: [
      '[Tuliskan asal-usul nama Susukan di sini, misalnya dari kata "susukan" yang berarti saluran air, karena dusun ini dilalui saluran irigasi yang mengaliri sawah warga sejak masa lampau.]',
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
  struktur: strukturPapan,
  pengurusBeranda: pengurusPapan,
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

/**
 * Potensi Susukan 1 dari sumber publik: Radar Jogja (2019), Kompas (2010),
 * SID Kalurahan Margokaton (data kebudayaan), dan Profil Budaya Margokaton.
 * Unggulan: Makam & haul Simbah Susuk. Batik ditulis sebagai warisan budaya (perajinnya sudah tidak aktif).
 */
export const potensiSusukan: PotensiDoc = {
  unggulan: {
    kategori: 'Tempat sejarah',
    judul: 'Makam & haul',
    aksen: 'Simbah Susuk',
    deskripsi:
      'Kyai Susuk dikenal sebagai perintis Padukuhan Susukan I dan II. Makamnya masih dirawat warga hingga kini, dan warga menggelar haul Kyai & Nyai Susuk untuk mengenang jasa beliau.',
    fakta: [
      { nilai: 'I & II', label: 'Susukan yang dirintis' },
      { nilai: '6', label: 'Nomor di papan peta' },
    ],
    fotoLabel: 'Foto makam Simbah Susuk',
    foto: '',
    kartuJudul: 'Makam & haul Simbah Susuk',
    kartuDeskripsi: 'Makam perintis Susukan yang masih dirawat warga, dengan tradisi haul.',
  },
  daftar: [
    {
      judul: 'Batik khas Susukan',
      deskripsi:
        'Warisan budaya: Susukan pernah menjadi sentra batik dengan masa jaya sekitar 1980. Motif khasnya Celeng Kewengen, Gedog, dan Rujak Sendeng.',
      fotoLabel: 'Foto batik khas Susukan',
      foto: '',
    },
    {
      judul: 'Yoni Pesanggrahan Handoko',
      deskripsi: 'Yoni dan batu candi yang belum selesai dipahat, peninggalan masa klasik di Susukan I.',
      fotoLabel: 'Foto yoni Pesanggrahan Handoko',
      foto: '',
    },
    {
      judul: 'Talang air peninggalan Belanda',
      deskripsi: 'Talang irigasi dari masa kolonial Belanda, bagian dari sejarah pengairan sawah di Susukan I.',
      fotoLabel: 'Foto talang air',
      foto: '',
    },
  ],
}

export const seedPotensi: PotensiDoc = potensiSusukan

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

/** Kategori titik di peta. UMKM tidak di sini: diambil otomatis dari data UMKM (admin → UMKM). */
export const kategoriPeta = ['Tempat ibadah', 'Sekolah', 'Tempat sejarah', 'Fasilitas umum', 'Tokoh masyarakat', 'Kesehatan'] as const

/** Kategori yang penandanya oranye (huruf A–H di papan peta); selainnya hijau. */
export const kategoriTokoh = 'Tokoh masyarakat'

/** Gambar peta satelit (dari Papan Peta Informasi Susukan 1) untuk peta pratinjau. */
export const gambarPeta = '/images/peta-susukan1.webp'
/** Rasio gambar peta (lebar / tinggi). */
export const rasioPeta = 1600 / 1608
/** Pusat peta bawaan (tengah Dusun Susukan 1). */
export const pusatDusun: Koordinat = { lat: -7.7105, lng: 110.2880 }
/** Kategori penanda untuk UMKM (diambil dari data UMKM, bukan daftar tempat). */
export const kategoriUmkm = 'UMKM'

export type Titik = {
  /** Kode penanda seperti di papan peta: angka untuk fasilitas, huruf untuk tokoh masyarakat */
  kode?: string
  nama: string
  kategori: string
  /** Jabatan / keterangan singkat, mis. "Kepala RT 1" */
  keterangan?: string
  /** Koordinat tempat (ujung penanda) */
  lat: number
  lng: number
  /** Link Google Maps tempat ini (opsional) */
  gmaps: string
}

export type Peta = {
  /** Tidak dipakai lagi (dulu: URL embed Google My Maps). */
  embedUrl?: string
  titik: Titik[]
  /** Garis batas dusun (titik-titik sudut, searah jarum jam) */
  batas: Koordinat[]
}

/** Isi Papan Peta Informasi Susukan 1 (KKNM UNY 2026). Link dari QR code di papan, koordinat dari link tersebut. */
export const titikPapan: Titik[] = [
  { kode: '1', nama: 'Masjid Darul Falah', kategori: 'Tempat ibadah', lat: -7.7120315, lng: 110.2888097, gmaps: 'https://maps.app.goo.gl/VaVzgqB4GhdJSbVD6' },
  { kode: '2', nama: 'Mushola Al Iman', kategori: 'Tempat ibadah', lat: -7.709726, lng: 110.289895, gmaps: 'https://goo.gl/maps/sdjxZfseNKRyebjS7' },
  { kode: '3', nama: 'Mushola Al Miftah', kategori: 'Tempat ibadah', lat: -7.71133, lng: 110.287522, gmaps: 'https://goo.gl/maps/Zzwi7xhSCGhTVCEL7' },
  { kode: '4', nama: 'TK ABA Margokaton 1', kategori: 'Sekolah', lat: -7.7123434, lng: 110.2890251, gmaps: 'https://maps.app.goo.gl/6BvKcXeQ2PxmpH2q7' },
  { kode: '5', nama: 'KB Aisyiyah Darul Falah', kategori: 'Sekolah', lat: -7.712203, lng: 110.2891869, gmaps: 'https://maps.app.goo.gl/wYm4SuTCcZ6Nm6PM8' },
  { kode: '6', nama: 'Makam Simbah Susuk', kategori: 'Tempat sejarah', lat: -7.709165, lng: 110.288479, gmaps: 'https://goo.gl/maps/4a4JhACfwwKFDzKs7' },
  { kode: '7', nama: 'Yoni Pesanggrahan Handoko', kategori: 'Tempat sejarah', lat: -7.7079375, lng: 110.2883125, gmaps: 'https://maps.app.goo.gl/Kk924dtVhjZDikaKA' },
  { kode: '8', nama: 'Tugu Ngejaman', kategori: 'Fasilitas umum', lat: -7.711335, lng: 110.288218, gmaps: 'https://goo.gl/maps/ve6HLhKZHVcyfyab8' },
  { kode: '9', nama: 'Lapangan Voli Susukan 1', kategori: 'Fasilitas umum', lat: -7.7111455, lng: 110.2887825, gmaps: 'https://maps.app.goo.gl/1qAKYcKWCW6z7g939' },
  { kode: '10', nama: 'Makam Ngestisono', kategori: 'Fasilitas umum', lat: -7.7093158, lng: 110.2891057, gmaps: 'https://maps.app.goo.gl/JafYXEqPmDpZtZG6A' },
  { kode: 'A', nama: 'Bpk Saptono', kategori: 'Tokoh masyarakat', keterangan: 'Kepala Dukuh Susukan 1', lat: -7.7117375, lng: 110.2870469, gmaps: 'https://maps.app.goo.gl/zyxUzEsHGkyYeFLfA' },
  { kode: 'B', nama: 'Bpk Tarwadi', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RT 1', lat: -7.70869, lng: 110.289278, gmaps: 'https://goo.gl/maps/PU6RKwdEcEf8tPMr8' },
  { kode: 'C', nama: 'Bpk Kahana', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RT 2', lat: -7.710641, lng: 110.288808, gmaps: 'https://goo.gl/maps/gq35Wkv73ckUpGN58' },
  { kode: 'D', nama: 'Bpk Drs. Yunanta', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RT 3', lat: -7.711456, lng: 110.287155, gmaps: 'https://goo.gl/maps/EU5Gk9u58tDgRcjT6' },
  { kode: 'E', nama: 'Bpk Heri Paryanto', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RT 4', lat: -7.710937, lng: 110.286737, gmaps: 'https://goo.gl/maps/UBmpsuhwxFowAyaHA' },
  { kode: 'F', nama: 'Bpk Witono', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RT 5', lat: -7.7107, lng: 110.285695, gmaps: 'https://goo.gl/maps/Qx7z561ssteszUV8A' },
  { kode: 'G', nama: 'Bpk Suparyanto', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RW 1', lat: -7.710803, lng: 110.289774, gmaps: 'https://goo.gl/maps/qg4e8gdE7FN2shb46' },
  { kode: 'H', nama: 'Bpk Bairuni Widayana', kategori: 'Tokoh masyarakat', keterangan: 'Kepala RW 2', lat: -7.711417, lng: 110.288074, gmaps: 'https://goo.gl/maps/CJs3guiXPsNvn4Kb8' },
]

/** Batas Dusun Susukan 1, ditelusuri dari garis merah di papan peta. */
export const batasPapan: Koordinat[] = [
  { lat: -7.707270, lng: 110.287581 },
  { lat: -7.707516, lng: 110.287136 },
  { lat: -7.707947, lng: 110.286807 },
  { lat: -7.708655, lng: 110.286535 },
  { lat: -7.709675, lng: 110.286362 },
  { lat: -7.709709, lng: 110.286286 },
  { lat: -7.709650, lng: 110.285778 },
  { lat: -7.709731, lng: 110.285441 },
  { lat: -7.710350, lng: 110.284948 },
  { lat: -7.710932, lng: 110.284688 },
  { lat: -7.711443, lng: 110.285231 },
  { lat: -7.711753, lng: 110.285781 },
  { lat: -7.712184, lng: 110.286204 },
  { lat: -7.711946, lng: 110.286450 },
  { lat: -7.712001, lng: 110.286615 },
  { lat: -7.712416, lng: 110.286910 },
  { lat: -7.712409, lng: 110.288697 },
  { lat: -7.713758, lng: 110.289503 },
  { lat: -7.712311, lng: 110.289468 },
  { lat: -7.709019, lng: 110.291252 },
  { lat: -7.708420, lng: 110.290866 },
  { lat: -7.707783, lng: 110.289260 },
  { lat: -7.707274, lng: 110.288139 },
  { lat: -7.707235, lng: 110.287857 },
]

export const seedPeta: Peta = {
  titik: titikPapan,
  batas: batasPapan,
}
