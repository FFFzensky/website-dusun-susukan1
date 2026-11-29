/**
 * Kecilkan foto sebelum disimpan (lebar maks. `maxW` px, JPEG kualitas 0.8)
 * lalu kembalikan sebagai data URL. Dipakai karena belum ada server penyimpanan file.
 */
export async function compressImage(file: File, maxW = 1200, quality = 0.8): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar (JPG/PNG).')
  if (file.size > 8 * 1024 * 1024) throw new Error('Ukuran foto maksimal 8 MB.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('Foto tidak bisa dibaca.'))
      i.src = url
    })
    const scale = Math.min(1, maxW / img.width)
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.width * scale)
    canvas.height = Math.round(img.height * scale)
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', quality)
  } finally {
    URL.revokeObjectURL(url)
  }
}
