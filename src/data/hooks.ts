import { useMemo } from 'react'
import { firebaseAktif } from '../lib/firebase'
import { bulat6, dariGambar } from '../lib/geo'
import type { Akun } from '../lib/akun'
import { useCollection, useDocument } from '../lib/store'
import { kosongKegiatan, kosongPenduduk, kosongPeta, kosongPotensi, kosongProfil, kosongSitus } from './kosong'
import { seedBerita, seedProduk, type Berita, type Produk } from './content'
import { seedPenduduk, type DataPenduduk } from './penduduk'
import {
  batasPapan,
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
 *   kunjungan/{tanggal}     jumlah pengunjung per hari (hanya admin yang bisa membaca)
 *   konten/situs            identitas, kontak, kepala dusun
 *   konten/profil           sejarah, visi-misi, geografis, struktur, pengurus, lembaga
 *   konten/potensi          potensi unggulan & daftar potensi
 *   konten/kegiatan         galeri beranda, album, agenda
 *   konten/peta             embed Google My Maps & daftar tempat
 *   konten/penduduk         data kependudukan
 *   admins/{uid}            akun admin & teknisi (dikelola teknisi lewat menu Kelola akun)
 */

/** Data contoh hanya dipakai di mode demo. Dengan Firebase, yang belum diisi tetap kosong. */
const awal = <T>(contoh: T, kosong: T) => (firebaseAktif ? kosong : contoh)
const awalSitus = awal(seedSitus, kosongSitus)
const awalProfil = awal(seedProfil, kosongProfil)
const awalPotensi = awal(seedPotensi, kosongPotensi)
const awalKegiatan = awal(seedKegiatan, kosongKegiatan)
const awalPeta = awal(seedPeta, kosongPeta)
const awalPenduduk = awal(seedPenduduk, kosongPenduduk)

const terbit = { field: 'status', equals: 'Terbit' }
/** Berita untuk halaman publik — hanya yang sudah terbit (draf tidak bisa dibaca publik). */
export const useBerita = () => useCollection<Berita>('berita', seedBerita, terbit)
/** Semua berita termasuk draf — hanya untuk halaman admin. */
export const useSemuaBerita = () => useCollection<Berita>('berita', seedBerita)
/** Data lama menyimpan posisi sebagai persen di gambar peta (x/y); ubah ke koordinat. */
type PosisiLama = { x?: number; y?: number; lat?: number; lng?: number }
function keKoordinat<T extends PosisiLama>(o: T): T {
  if (o.lat != null && o.lng != null) return o
  if (o.x == null || o.y == null) return o
  const k = dariGambar(o.x, o.y)
  const { x: _x, y: _y, ...sisa } = o
  return { ...sisa, lat: bulat6(k.lat), lng: bulat6(k.lng) } as T
}

export const useProduk = () => {
  const [nilai, set, ...lain] = useCollection<Produk>('produk', seedProduk)
  const rapi = useMemo(() => (nilai.some((p) => (p as PosisiLama).x != null) ? nilai.map(keKoordinat) : nilai), [nilai])
  return [rapi, set, ...lain] as const
}

export const useSitus = () => useDocument<Situs>('konten/situs', awalSitus)
/** Data lama menyimpan satu Ketua RW sebagai objek; sekarang daftar (bisa lebih dari satu RW). */
function rapikanProfil(p: Profil): Profil {
  const rw = p.struktur.rw as Profil['struktur']['rw'] | Profil['struktur']['rw'][number] | undefined
  return Array.isArray(rw) ? p : { ...p, struktur: { ...p.struktur, rw: rw ? [rw] : [] } }
}
export const useProfil = () => {
  const [nilai, set, loaded, segar] = useDocument<Profil>('konten/profil', awalProfil)
  const rapi = useMemo(() => rapikanProfil(nilai), [nilai])
  return [rapi, set, loaded, segar] as const
}
export const usePotensi = () => useDocument<PotensiDoc>('konten/potensi', awalPotensi)
export const useKegiatan = () => useDocument<Kegiatan>('konten/kegiatan', awalKegiatan)
export const usePeta = () => {
  const [nilai, set, loaded, segar] = useDocument<Peta>('konten/peta', awalPeta)
  const rapi = useMemo<Peta>(
    () => ({ ...nilai, titik: (nilai.titik ?? []).map(keKoordinat), batas: nilai.batas ?? batasPapan }),
    [nilai],
  )
  return [rapi, set, loaded, segar] as const
}
export const usePenduduk = () => useDocument<DataPenduduk>('konten/penduduk', awalPenduduk)

/** Status muat semua halaman konten. `segar` = sudah dicocokkan dengan server, aman diubah admin. */
export function useKontenSiap() {
  const semua = [useSitus(), useProfil(), usePotensi(), useKegiatan(), usePeta(), usePenduduk()]
  return { loaded: semua.every((x) => x[2]), segar: semua.every((x) => x[3]) }
}

/** Urutkan kiriman warga dari yang terbaru. */
function terbaru<T extends { tanggal: string; dibuat?: number }>(daftar: T[]) {
  return [...daftar].sort((a, b) => b.tanggal.localeCompare(a.tanggal) || (b.dibuat ?? 0) - (a.dibuat ?? 0))
}

export type Saran = { id: string; nama: string; kontak: string; pesan: string; tanggal: string; dibaca: boolean; dibuat?: number }
const kosongSaran: Saran[] = []
/** Hanya untuk halaman admin (publik tidak boleh membaca pesan). */
export function useSaran() {
  const [data, set] = useCollection<Saran>('saran', kosongSaran)
  return [useMemo(() => terbaru(data), [data]), set] as const
}

export type Pendaftaran = {
  id: string
  /** Nama toko / UMKM */
  namaUsaha: string
  /** Link lokasi Google Maps */
  gmaps?: string
  /** Field formulir lama — hanya ada di pendaftaran sebelum formulir disederhanakan */
  pemilik?: string
  rt?: string
  whatsapp?: string
  produk?: string
  tanggal: string
  dibuat?: number
}
const kosongDaftar: Pendaftaran[] = []
/** Hanya untuk halaman admin. */
export function usePendaftaran() {
  const [data, set] = useCollection<Pendaftaran>('pendaftaran', kosongDaftar)
  return [useMemo(() => terbaru(data), [data]), set] as const
}

const kosongAkun: Akun[] = []
/** Hanya untuk teknisi (akun lain ditolak server). Teknisi di atas, lalu urut nama. */
export function useAkun() {
  const [data, , loaded] = useCollection<Akun>('admins', kosongAkun)
  const urut = useMemo(
    () => [...data].sort((a, b) => Number(b.peran === 'teknisi') - Number(a.peran === 'teknisi') || a.nama.localeCompare(b.nama)),
    [data],
  )
  return [urut, loaded] as const
}
