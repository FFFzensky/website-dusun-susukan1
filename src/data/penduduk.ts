/** Data kependudukan. Angka contoh dari desain — ganti lewat halaman admin "Data Penduduk". */

export type Baris = { label: string; jumlah: number }

export type BarisRT = { label: string; kk: number; laki: number; perempuan: number }

export type DataPenduduk = {
  tahun: number
  diperbarui: string
  diperbaruiOleh?: string
  ringkasan: {
    luas: string
    trendPenduduk: string
    trendKK: string
  }
  perRT: BarisRT[]
  piramida: { umur: string; laki: number; perempuan: number }[]
  pendidikan: Baris[]
  pekerjaan: Baris[]
  agama: Baris[]
  perkawinan: Baris[]
}

/** Total dusun dihitung otomatis dari data per RT. */
export function totalPenduduk(p: DataPenduduk) {
  const kk = p.perRT.reduce((s, r) => s + r.kk, 0)
  const laki = p.perRT.reduce((s, r) => s + r.laki, 0)
  const perempuan = p.perRT.reduce((s, r) => s + r.perempuan, 0)
  return { kk, laki, perempuan, jiwa: laki + perempuan, rt: p.perRT.length }
}

export const seedPenduduk: DataPenduduk = {
  tahun: 2026,
  diperbarui: '[Bulan] 2026',
  ringkasan: {
    luas: '48 ha',
    trendPenduduk: '+12 dari 2025',
    trendKK: '+4 dari 2025',
  },
  perRT: [
    { label: 'RT 01', kk: 92, laki: 158, perempuan: 162 },
    { label: 'RT 02', kk: 88, laki: 147, perempuan: 151 },
    { label: 'RT 03', kk: 95, laki: 170, perempuan: 166 },
    { label: 'RT 04', kk: 87, laki: 143, perempuan: 151 },
  ],
  piramida: [
    { umur: '65+', laki: 38, perempuan: 46 },
    { umur: '55–64', laki: 52, perempuan: 55 },
    { umur: '45–54', laki: 78, perempuan: 80 },
    { umur: '35–44', laki: 92, perempuan: 95 },
    { umur: '25–34', laki: 101, perempuan: 98 },
    { umur: '15–24', laki: 104, perempuan: 102 },
    { umur: '5–14', laki: 96, perempuan: 94 },
    { umur: '0–4', laki: 57, perempuan: 60 },
  ],
  pendidikan: [
    { label: 'Tidak/belum sekolah', jumlah: 180 },
    { label: 'SD/sederajat', jumlah: 342 },
    { label: 'SMP/sederajat', jumlah: 268 },
    { label: 'SMA/SMK', jumlah: 301 },
    { label: 'Diploma', jumlah: 42 },
    { label: 'S1 ke atas', jumlah: 65 },
  ],
  pekerjaan: [
    { label: 'Petani', jumlah: 412 },
    { label: 'Buruh tani', jumlah: 136 },
    { label: 'Pedagang / UMKM', jumlah: 98 },
    { label: 'Karyawan swasta', jumlah: 87 },
    { label: 'PNS / TNI / Polri', jumlah: 21 },
    { label: 'Pelajar / mahasiswa', jumlah: 280 },
    { label: 'Belum / tidak bekerja', jumlah: 214 },
  ],
  agama: [
    { label: 'Islam', jumlah: 1218 },
    { label: 'Kristen', jumlah: 18 },
    { label: 'Katolik', jumlah: 12 },
    { label: 'Hindu', jumlah: 0 },
    { label: 'Buddha', jumlah: 0 },
  ],
  perkawinan: [
    { label: 'Belum kawin', jumlah: 498 },
    { label: 'Kawin', jumlah: 652 },
    { label: 'Cerai hidup', jumlah: 28 },
    { label: 'Cerai mati', jumlah: 70 },
  ],
}
