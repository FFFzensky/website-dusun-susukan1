import { useCollection, useDocument } from '../lib/store'
import { seedBerita, seedProduk, type Berita, type Produk } from './content'
import { seedPenduduk, type DataPenduduk } from './penduduk'
import {
  seedKegiatan,
  seedPeta,
  seedPotensi,
  seedProfil,
  seedSitus,
  type Kegiatan,
  type Peta,
  type PotensiDoc,
  type Profil,
  type Situs,
} from './konten'

/*
 * Struktur database (Cloud Firestore):
 *
 *   berita/{id}             berita & pengumuman
 *   produk/{id}             produk UMKM
 *   saran/{id}              pesan dari form Kontak (hanya admin yang bisa membaca)
 *   pendaftaran/{id}        pendaftaran usaha dari warga (hanya admin yang bisa membaca)
 *   media/{id}              foto yang diunggah admin (data URL terkompresi)
 *   konten/situs            identitas, kontak, kepala dusun
 *   konten/profil           sejarah, visi-misi, geografis, struktur, pengurus, lembaga
 *   konten/potensi          potensi unggulan & daftar potensi
 *   konten/kegiatan         galeri beranda, album, agenda
 *   konten/peta             embed Google My Maps & daftar tempat
 *   konten/penduduk         data kependudukan
 *   admins/{uid}            daftar akun admin (dibuat manual di Firebase Console)
 */

const terbit = { field: 'status', equals: 'Terbit' }
/** Berita untuk halaman publik — hanya yang sudah terbit (draf tidak bisa dibaca publik). */
export const useBerita = () => useCollection<Berita>('berita', seedBerita, terbit)
/** Semua berita termasuk draf — hanya untuk halaman admin. */
export const useSemuaBerita = () => useCollection<Berita>('berita', seedBerita)
export const useProduk = () => useCollection<Produk>('produk', seedProduk)

export const useSitus = () => useDocument<Situs>('konten/situs', seedSitus)
export const useProfil = () => useDocument<Profil>('konten/profil', seedProfil)
export const usePotensi = () => useDocument<PotensiDoc>('konten/potensi', seedPotensi)
export const useKegiatan = () => useDocument<Kegiatan>('konten/kegiatan', seedKegiatan)
export const usePeta = () => useDocument<Peta>('konten/peta', seedPeta)
export const usePenduduk = () => useDocument<DataPenduduk>('konten/penduduk', seedPenduduk)

export type Saran = { id: string; nama: string; kontak: string; pesan: string; tanggal: string; dibaca: boolean }
const kosongSaran: Saran[] = []
/** Hanya untuk halaman admin (publik tidak boleh membaca pesan). */
export const useSaran = () => useCollection<Saran>('saran', kosongSaran)

export type Pendaftaran = {
  id: string
  namaUsaha: string
  pemilik: string
  rt: string
  whatsapp: string
  produk: string
  tanggal: string
}
const kosongDaftar: Pendaftaran[] = []
/** Hanya untuk halaman admin. */
export const usePendaftaran = () => useCollection<Pendaftaran>('pendaftaran', kosongDaftar)

/** Semua data contoh — dipakai tombol "Isi database dengan data contoh" di Pengaturan. */
export const dataContoh = {
  koleksi: { berita: seedBerita, produk: seedProduk },
  dokumen: {
    'konten/situs': seedSitus,
    'konten/profil': seedProfil,
    'konten/potensi': seedPotensi,
    'konten/kegiatan': seedKegiatan,
    'konten/peta': seedPeta,
    'konten/penduduk': seedPenduduk,
  },
}
