export function formatRupiah(n: number) {
  return 'Rp' + n.toLocaleString('id-ID')
}

export function formatNumber(n: number) {
  return n.toLocaleString('id-ID')
}

/** Buat link wa.me. Nomor boleh diawali 0 / +62 / 62. */
export function waLink(phone: string | undefined, text?: string) {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^0/, '62')
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/'
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

/** Tanggal hari ini menurut WIB, mis. "2026-10-12". */
export function hariIni() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date())
}

/** "2026-10-12" -> "12 Okt 2026" */
export function formatTanggal(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return iso
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
}
