import { useState, type FormEvent, type MouseEvent } from 'react'
import { AdvancedMarker, useMap, useMapsLibrary, type MapMouseEvent } from '@vis.gl/react-google-maps'
import { Link2, LoaderCircle, MousePointerClick, Search, X } from 'lucide-react'
import { PinIkon, warnaPin } from '../ui/MapPreview'
import { googleMapsAktif } from '../map/config'
import { GarisBatas, PetaSatelit } from '../map/GoogleDasar'
import { usePeta } from '../../data/hooks'
import { gambarPeta, rasioPeta, type Titik } from '../../data/konten'
import { bulat6, dariGambar, keGambar, koordinatDariLink, type Koordinat } from '../../lib/geo'

/** Hasil memilih lokasi. `nama` & `gmaps` terisi kalau yang diklik adalah tempat/toko di Google Maps. */
export type LokasiDipilih = Koordinat & { nama?: string; gmaps?: string }

type Props = {
  value?: Koordinat
  kategori: string
  kode?: string
  /** Penanda lain yang sudah ada, ditampilkan kecil sebagai patokan. */
  lain?: (Pick<Titik, 'nama' | 'kategori'> & Koordinat)[]
  onPilih: (v: LokasiDipilih) => void
  /** Kalau diisi, tampil tombol untuk melepas penanda dari peta. */
  onHapus?: () => void
}

/**
 * Pilih lokasi untuk penanda. Dengan Google Maps: klik toko/tempat di peta (nama, link & koordinat
 * terisi otomatis), cari nama tempat, atau klik titik mana saja. Tanpa Google Maps: klik gambar papan peta.
 */
export function PilihLokasi(props: Props) {
  const ada = props.value?.lat != null && props.value?.lng != null
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-body-sm font-medium text-fg">
          <MousePointerClick className="size-4 text-icon-brand" aria-hidden />
          {googleMapsAktif ? 'Klik toko / tempat di peta, atau cari namanya' : ada ? 'Klik di peta untuk memindah penanda' : 'Klik di peta untuk menaruh penanda'}
        </p>
        {ada && props.onHapus && (
          <button type="button" onClick={props.onHapus} className="inline-flex items-center gap-1 text-body-sm text-fg-danger hover:underline">
            <X className="size-3.5" aria-hidden /> Lepas dari peta
          </button>
        )}
      </div>
      {googleMapsAktif ? <PilihGoogle {...props} /> : <PilihGambar {...props} />}
      <DariLink onPilih={props.onPilih} />
      <p className="text-xs text-fg-secondary">
        {ada ? `Koordinat: ${props.value!.lat.toFixed(6)}, ${props.value!.lng.toFixed(6)}.` : 'Belum ada penanda.'} Titik kecil = penanda lain sebagai
        patokan.
      </p>
    </div>
  )
}

/** Tempel link Google Maps versi panjang → koordinatnya diambil. */
function DariLink({ onPilih }: { onPilih: (v: LokasiDipilih) => void }) {
  const [buka, setBuka] = useState(false)
  const [link, setLink] = useState('')
  const [salah, setSalah] = useState(false)
  if (!buka)
    return (
      <button type="button" onClick={() => setBuka(true)} className="inline-flex items-center gap-1.5 self-start text-body-sm text-fg-brand hover:underline">
        <Link2 className="size-4" aria-hidden /> Ambil lokasi dari link Google Maps
      </button>
    )
  const pakai = () => {
    const k = koordinatDariLink(link)
    if (!k) return setSalah(true)
    onPilih({ lat: bulat6(k.lat), lng: bulat6(k.lng), gmaps: link.trim() })
    setLink('')
    setSalah(false)
    setBuka(false)
  }
  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2">
        <input
          value={link}
          onChange={(e) => (setLink(e.target.value), setSalah(false))}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), pakai())}
          placeholder="https://www.google.com/maps/place/…"
          aria-label="Link Google Maps"
          className="min-w-0 flex-1 rounded-md border border-line bg-glass px-3 py-2 text-body-sm text-fg outline-none focus:border-line-brand"
        />
        <button type="button" onClick={pakai} className="rounded-md bg-accent px-3 text-body-sm font-medium text-fg-on-accent">
          Pakai
        </button>
      </div>
      <p className={salah ? 'text-xs text-fg-danger' : 'text-xs text-fg-secondary'}>
        {salah
          ? 'Koordinat tidak ditemukan. Link pendek (maps.app.goo.gl) harus dibuka dulu di browser, lalu salin link panjang dari address bar.'
          : 'Buka tempatnya di Google Maps, lalu salin link dari address bar browser.'}
      </p>
    </div>
  )
}

/* ------------------------------ Google Maps ------------------------------ */

function PilihGoogle({ value, kategori, kode, lain = [], onPilih }: Props) {
  const [peta] = usePeta()
  const [memuat, setMemuat] = useState(false)
  const [info, setInfo] = useState('')
  const places = useMapsLibrary('places')

  const dariTempat = async (placeId: string, cadangan: Koordinat) => {
    if (!places) return onPilih(cadangan)
    setMemuat(true)
    try {
      const p = new places.Place({ id: placeId })
      await p.fetchFields({ fields: ['displayName', 'location', 'googleMapsURI'] })
      const k = p.location ? { lat: p.location.lat(), lng: p.location.lng() } : cadangan
      onPilih({ lat: bulat6(k.lat), lng: bulat6(k.lng), nama: p.displayName ?? undefined, gmaps: p.googleMapsURI ?? undefined })
      setInfo(p.displayName ? `Dipilih: ${p.displayName}` : '')
    } catch {
      onPilih(cadangan)
      setInfo('Detail tempat gagal diambil; hanya koordinat yang dipakai.')
    } finally {
      setMemuat(false)
    }
  }

  const klik = (ev: MapMouseEvent) => {
    const ll = ev.detail.latLng
    if (!ll) return
    const k = { lat: bulat6(ll.lat), lng: bulat6(ll.lng) }
    if (ev.detail.placeId) {
      ev.stop() // jangan buka jendela info bawaan Google
      void dariTempat(ev.detail.placeId, k)
    } else {
      onPilih(k)
      setInfo('')
    }
  }

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-lg border border-line bg-[#1f2a12]">
      <PetaSatelit
        batas={peta.batas}
        className="absolute inset-0"
        gestureHandling="greedy"
        clickableIcons
        draggableCursor="crosshair"
        onClick={klik}
        {...(value ? { defaultCenter: value } : {})}
      >
        <GarisBatas batas={peta.batas} />
        {lain.map((t, i) => (
          <AdvancedMarker key={t.nama + i} position={{ lat: t.lat, lng: t.lng }} title={t.nama} clickable={false} zIndex={1}>
            <span className="block size-2.5 translate-y-1/2 rounded-full border border-white/80 opacity-80" style={{ backgroundColor: warnaPin(t) }} />
          </AdvancedMarker>
        ))}
        {value && (
          <AdvancedMarker
            position={value}
            zIndex={1000}
            draggable
            onDragEnd={(e) => e.latLng && onPilih({ lat: bulat6(e.latLng.lat()), lng: bulat6(e.latLng.lng()) })}
          >
            <PinIkon t={{ kategori, kode: kode || undefined }} className="block w-8 drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]" />
          </AdvancedMarker>
        )}
        <CariTempat onHasil={(placeId, k) => dariTempat(placeId, k)} />
      </PetaSatelit>
      {(memuat || info) && (
        <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-md bg-glass px-3 py-1.5 text-body-sm text-fg shadow-panel">
          {memuat && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          {memuat ? 'Mengambil data tempat…' : info}
        </div>
      )}
    </div>
  )
}

/** Kotak cari tempat (Places API) di pojok kiri atas peta. */
function CariTempat({ onHasil }: { onHasil: (placeId: string, k: Koordinat) => void }) {
  const map = useMap()
  const places = useMapsLibrary('places')
  const [q, setQ] = useState('')
  const [hasil, setHasil] = useState<google.maps.places.Place[]>([])
  const [kosong, setKosong] = useState(false)

  const cari = async (e: FormEvent) => {
    e.preventDefault()
    if (!places || !q.trim()) return
    const c = map?.getCenter()
    try {
      const { places: daftar } = await places.Place.searchByText({
        textQuery: q.trim(),
        fields: ['id', 'displayName', 'formattedAddress', 'location'],
        maxResultCount: 5,
        ...(c ? { locationBias: { center: c, radius: 2000 } } : {}),
      })
      setHasil(daftar)
      setKosong(daftar.length === 0)
    } catch {
      setHasil([])
      setKosong(true)
    }
  }

  return (
    <div className="absolute top-2 left-2 z-10 w-[min(320px,calc(100%-60px))]">
      <form onSubmit={cari} className="flex items-center gap-2 rounded-md bg-white px-3 py-2 shadow-panel">
        <Search className="size-4 shrink-0 text-neutral-500" aria-hidden />
        <input
          value={q}
          onChange={(e) => (setQ(e.target.value), setKosong(false))}
          placeholder="Cari tempat, mis. Toko Latifa"
          aria-label="Cari tempat di Google Maps"
          className="min-w-0 flex-1 bg-transparent text-body-sm text-neutral-900 outline-none placeholder:text-neutral-500"
        />
      </form>
      {(hasil.length > 0 || kosong) && (
        <ul className="mt-1 overflow-hidden rounded-md bg-white text-body-sm text-neutral-900 shadow-panel">
          {kosong && <li className="px-3 py-2 text-neutral-500">Tidak ditemukan.</li>}
          {hasil.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="flex w-full flex-col px-3 py-2 text-left hover:bg-neutral-100"
                onClick={() => {
                  const loc = p.location
                  if (loc) {
                    map?.panTo(loc)
                    map?.setZoom(19)
                    onHasil(p.id, { lat: loc.lat(), lng: loc.lng() })
                  }
                  setHasil([])
                }}
              >
                <span className="font-medium">{p.displayName}</span>
                <span className="truncate text-xs text-neutral-500">{p.formattedAddress}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ------------------------------ Gambar papan peta (tanpa Google) ------------------------------ */

function PilihGambar({ value, kategori, kode, lain = [], onPilih }: Props) {
  const pos = value ? keGambar(value) : null
  const klik = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const k = dariGambar(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
    onPilih({ lat: bulat6(k.lat), lng: bulat6(k.lng) })
  }
  return (
    <div
      onClick={klik}
      className="relative w-full max-w-[520px] cursor-crosshair overflow-hidden rounded-lg border border-line bg-[#1f2a12]"
      style={{ aspectRatio: String(rasioPeta) }}
    >
      <img src={gambarPeta} alt="Peta satelit Susukan 1" className="absolute inset-0 size-full select-none" draggable={false} />
      {lain.map((t, i) => {
        const p = keGambar(t)
        return (
          <span
            key={t.nama + i}
            title={t.nama}
            className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 opacity-70"
            style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundColor: warnaPin(t) }}
          />
        )
      })}
      {pos && (
        <PinIkon
          t={{ kategori, kode: kode || undefined }}
          className="pointer-events-none absolute w-7 drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]"
          style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -100%)' }}
        />
      )}
    </div>
  )
}
