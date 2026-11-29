/**
 * Kecilkan foto sebelum disimpan lalu kembalikan sebagai data URL (JPEG).
 * Hasil dijaga di bawah ±700 KB supaya muat di satu dokumen Firestore (batas 1 MB).
 */
export async function compressImage(file: File, maxW = 1400, quality = 0.82): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar (JPG/PNG).')
  if (file.size > 15 * 1024 * 1024) throw new Error('Ukuran foto maksimal 15 MB.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('Foto tidak bisa dibaca.'))
      i.src = url
    })
    let w = maxW
    let q = quality
    for (let i = 0; i < 6; i++) {
      const scale = Math.min(1, w / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
      const data = canvas.toDataURL('image/jpeg', q)
      if (data.length < 700_000) return data
      w = Math.round(w * 0.8)
      q = Math.max(0.6, q - 0.06)
    }
    throw new Error('Foto terlalu besar setelah dikecilkan. Coba foto lain.')
  } finally {
    URL.revokeObjectURL(url)
  }
}
