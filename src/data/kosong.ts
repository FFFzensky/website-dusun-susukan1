/**
 * Nilai awal saat dokumen di database belum diisi, dan pembersih data contoh.
 * Bagian yang kosong tidak ditampilkan di website publik.
 */
import { sama } from '../lib/sama'
import { seedKegiatan, seedPeta, seedPotensi, seedProfil, seedSitus, type Kegiatan, type Orang, type Peta, type PotensiDoc, type Profil, type Situs } from './konten'
import { seedPenduduk, type DataPenduduk } from './penduduk'

const tanpaNama = (o: Orang): Orang => ({ ...o, nama: '' })

export const kosongSitus: Situs = {
  ...seedSitus, // nama dusun, kelurahan, deskripsi, dan langkah surat memang berlaku
  desa: '',
  kampusKKN: '',
  kontak: { alamat: '', alamatLengkap: '', telepon: '', whatsapp: '', email: '', jamLayanan: '', jamLayananCatatan: '' },
  kepalaDusun: { nama: '', foto: '', kutipan: '', sambutan: '' },
  nomorPenting: seedSitus.nomorPenting.filter((n) => /^\d{3}$/.test(n.nomor)), // 110 & 113
}

export const kosongProfil: Profil = {
  sejarah: { paragraf: [], timeline: [], foto: '' },
  visi: '',
  visiCatatan: '',
  misi: [],
  geografis: {
    luas: '',
    ketinggian: '',
    jarakKantorDesa: '',
    batas: seedProfil.geografis.batas.map((b) => ({ ...b, wilayah: '' })),
    fotoPeta: '',
  },
  periode: '',
  struktur: {
    kadus: tanpaNama(seedProfil.struktur.kadus),
    rw: seedProfil.struktur.rw.map(tanpaNama),
    rt: seedProfil.struktur.rt.map(tanpaNama),
  },
  pengurusBeranda: seedProfil.pengurusBeranda.map(tanpaNama),
  lembaga: [],
}

/** Potensi diisi dari sumber publik tentang Susukan 1 (batik & situs sejarah), bukan contoh. */
export const kosongPotensi: PotensiDoc = seedPotensi

export const kosongKegiatan: Kegiatan = {
  galeriBeranda: seedKegiatan.galeriBeranda.map(() => ({ label: '', foto: '' })),
  album: [],
  agenda: [],
}

/** Daftar tempat di peta adalah data asli dari papan peta, bukan contoh. */
export const kosongPeta: Peta = seedPeta

export const kosongPenduduk: DataPenduduk = {
  tahun: new Date().getFullYear(),
  diperbarui: '',
  ringkasan: { luas: '', trendPenduduk: '', trendKK: '' },
  perRT: [],
  piramida: seedPenduduk.piramida.map((p) => ({ ...p, laki: 0, perempuan: 0 })),
  pendidikan: seedPenduduk.pendidikan.map((b) => ({ ...b, jumlah: 0 })),
  pekerjaan: seedPenduduk.pekerjaan.map((b) => ({ ...b, jumlah: 0 })),
  agama: seedPenduduk.agama.map((b) => ({ ...b, jumlah: 0 })),
  perkawinan: seedPenduduk.perkawinan.map((b) => ({ ...b, jumlah: 0 })),
}

/**
 * Kosongkan bagian yang masih persis sama dengan data contoh.
 * Semua yang sudah diubah admin dibiarkan apa adanya.
 */
export function buangContoh<T>(nilai: T, contoh: unknown, kosong: unknown): T {
  if (sama(nilai, contoh)) return kosong as T
  if (Array.isArray(nilai) && Array.isArray(contoh) && Array.isArray(kosong)) {
    // Daftar dengan slot tetap (mis. 4 foto galeri) dicocokkan per posisi
    if (contoh.length === kosong.length)
      return nilai.map((v, i) => (i < contoh.length ? buangContoh(v, contoh[i], kosong[i]) : v)) as T
    return nilai.filter((v) => !contoh.some((c) => sama(c, v)) || kosong.some((k) => sama(k, v))) as T
  }
  if (nilai && contoh && kosong && typeof nilai === 'object' && typeof contoh === 'object' && typeof kosong === 'object') {
    const c = contoh as Record<string, unknown>
    const k = kosong as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(nilai).map(([f, v]) => [f, f in c && f in k ? buangContoh(v, c[f], k[f]) : v]),
    ) as T
  }
  return nilai
}

/** Pasangan [data contoh, nilai kosong] per dokumen. */
export const dokumenContoh = {
  situs: [seedSitus, kosongSitus],
  profil: [seedProfil, kosongProfil],
  potensi: [seedPotensi, kosongPotensi],
  kegiatan: [seedKegiatan, kosongKegiatan],
  peta: [seedPeta, kosongPeta],
  penduduk: [seedPenduduk, kosongPenduduk],
} as const
