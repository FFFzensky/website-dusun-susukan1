/** Koordinat & konversi antara peta Google dan gambar Papan Peta Informasi. */

export type Koordinat = { lat: number; lng: number }

/**
 * Transformasi afin posisi pada gambar peta papan (persen dari kiri/atas) → koordinat,
 * dicocokkan dari 18 titik papan yang link Google Maps-nya diketahui (selisih rata-rata ±12 m).
 * [x, y, 1] · M = [lat, lng]
 */
const M = [
  [-3.5692035124393434e-6, 8.197843544566411e-5],
  [-8.525398764297476e-5, 1.7798332199170375e-6],
  [-7.706647389304238, 110.28422012686468],
] as const

/** Posisi pada gambar peta (persen) → koordinat. */
export function dariGambar(x: number, y: number): Koordinat {
  return {
    lat: x * M[0][0] + y * M[1][0] + M[2][0],
    lng: x * M[0][1] + y * M[1][1] + M[2][1],
  }
}

/** Koordinat → posisi pada gambar peta (persen). Bisa di luar 0–100 kalau tempatnya di luar gambar. */
export function keGambar({ lat, lng }: Koordinat): { x: number; y: number } {
  const a = M[0][0], b = M[1][0], c = M[0][1], d = M[1][1]
  const dl = lat - M[2][0], dg = lng - M[2][1]
  const det = a * d - b * c
  return { x: (d * dl - b * dg) / det, y: (a * dg - c * dl) / det }
}

const angka = (s: string | undefined) => (s != null && s.trim() !== '' && Number.isFinite(Number(s)) ? Number(s) : null)

/**
 * Ambil koordinat dari link Google Maps versi panjang (yang muncul di address bar browser).
 * Link pendek maps.app.goo.gl tidak bisa dibaca dari browser — buka dulu, lalu salin link panjangnya.
 */
export function koordinatDariLink(link: string): Koordinat | null {
  let s = link.trim()
  try {
    s = decodeURIComponent(s)
  } catch {
    /* biarkan apa adanya */
  }
  const pola = [
    /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/, // lokasi tempat (paling tepat)
    /[?&](?:q|query|ll|destination|center)=(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/,
    /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/, // posisi kamera peta
    /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/, // "-7.71, 110.28"
  ]
  for (const p of pola) {
    const m = s.match(p)
    const lat = angka(m?.[1]), lng = angka(m?.[2])
    if (lat != null && lng != null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return { lat, lng }
  }
  return null
}

/** Link Google Maps untuk sebuah koordinat. */
export const linkKoordinat = ({ lat, lng }: Koordinat) => `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`

/** Titik tengah sederhana dari sekumpulan koordinat. */
export function tengah(daftar: Koordinat[], cadangan: Koordinat): Koordinat {
  if (daftar.length === 0) return cadangan
  const lat = daftar.map((k) => k.lat), lng = daftar.map((k) => k.lng)
  return { lat: (Math.min(...lat) + Math.max(...lat)) / 2, lng: (Math.min(...lng) + Math.max(...lng)) / 2 }
}

export const bulat6 = (n: number) => Math.round(n * 1e6) / 1e6
