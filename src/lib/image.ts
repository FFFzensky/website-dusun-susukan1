/** Sisi terpanjang foto yang disimpan (Full HD). Foto yang lebih kecil tidak diperbesar. */
const SISI_MAKS = 1920
const KUALITAS = 0.82
/** Batas panjang data URL supaya muat di satu dokumen Firestore (batas 1 MB). */
const UKURAN_MAKS = 700_000

/**
 * Ubah foto menjadi WebP berukuran Full HD, lalu kembalikan sebagai data URL.
 * Semua foto yang diunggah admin lewat fungsi ini sebelum masuk ke database.
 */
export async function compressImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar (JPG/PNG/WebP).')
  if (file.size > 15 * 1024 * 1024) throw new Error('Ukuran foto maksimal 15 MB.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('Foto tidak bisa dibaca.'))
      i.src = url
    })
    let sisi = SISI_MAKS
    let q = KUALITAS
    for (let i = 0; i < 6; i++) {
      const scale = Math.min(1, sisi / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.width * scale))
      canvas.height = Math.max(1, Math.round(img.height * scale))
      const ctx = canvas.getContext('2d')!
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const data = await keWebp(canvas, ctx, q)
      if (data.length < UKURAN_MAKS) return data
      // Foto sangat detail: turunkan kualitas sedikit dulu, baru kecilkan ukurannya.
      if (q > 0.75) q = 0.75
      else sisi = Math.round(sisi * 0.8)
    }
    throw new Error('Foto terlalu besar setelah dikecilkan. Coba foto lain.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function keWebp(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, q: number): Promise<string> {
  const data = canvas.toDataURL('image/webp', q)
  if (data.startsWith('data:image/webp')) return data

  // Safari/iPhone tidak bisa membuat WebP (hasilnya PNG) → pakai encoder WebAssembly, dimuat hanya saat perlu.
  const { default: encode } = await import('@jsquash/webp/encode')
  const buffer = await encode(ctx.getImageData(0, 0, canvas.width, canvas.height), { quality: Math.round(q * 100) })
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = () => reject(new Error('Foto tidak bisa diproses.'))
    r.readAsDataURL(new Blob([buffer], { type: 'image/webp' }))
  })
}
