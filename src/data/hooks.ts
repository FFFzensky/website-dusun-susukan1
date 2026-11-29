import { useStored } from '../lib/store'
import { seedBerita, seedProduk, type Berita, type Produk } from './content'
import { seedPenduduk, type DataPenduduk } from './penduduk'

export const useBerita = () => useStored<Berita[]>('berita', seedBerita)
export const useProduk = () => useStored<Produk[]>('produk', seedProduk)
// v2: struktur per-RT (KK, laki-laki, perempuan)
export const usePenduduk = () => useStored<DataPenduduk>('penduduk-v2', seedPenduduk)

export type Saran = { id: string; nama: string; kontak: string; pesan: string; tanggal: string; dibaca: boolean }
export const useSaran = () => useStored<Saran[]>('saran', [])

export type Pendaftaran = {
  id: string
  namaUsaha: string
  pemilik: string
  rt: string
  whatsapp: string
  produk: string
  tanggal: string
}
export const usePendaftaran = () => useStored<Pendaftaran[]>('pendaftaran-umkm', [])
