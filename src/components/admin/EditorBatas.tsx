import { useEffect, useRef } from 'react'
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps'
import { PetaSatelit } from '../map/GoogleDasar'
import { bulat6, type Koordinat } from '../../lib/geo'

/**
 * Ubah garis batas dusun di Google Maps: geser titik sudut, tarik titik tengah garis untuk
 * menambah sudut baru, klik kanan titik sudut untuk menghapusnya.
 * Ganti `key` komponen ini untuk memuat ulang batas dari luar (mis. tombol "kembalikan").
 */
export function EditorBatas({ batas, onChange }: { batas: Koordinat[]; onChange: (b: Koordinat[]) => void }) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg border border-line bg-[#1f2a12]">
      <PetaSatelit batas={batas} className="absolute inset-0" gestureHandling="greedy" clickableIcons={false}>
        <PoligonBatas awal={batas} onChange={onChange} />
      </PetaSatelit>
    </div>
  )
}

function PoligonBatas({ awal, onChange }: { awal: Koordinat[]; onChange: (b: Koordinat[]) => void }) {
  const map = useMap()
  const maps = useMapsLibrary('maps')
  const ubah = useRef(onChange)
  useEffect(() => {
    ubah.current = onChange
  })
  const awalRef = useRef(awal)

  useEffect(() => {
    if (!map || !maps) return
    const poli = new maps.Polygon({
      paths: awalRef.current,
      editable: true,
      strokeColor: '#ff2d2d',
      strokeWeight: 3,
      fillColor: '#ff2d2d',
      fillOpacity: 0.08,
      map,
    })
    const path = poli.getPath()
    const kirim = () => ubah.current(path.getArray().map((ll) => ({ lat: bulat6(ll.lat()), lng: bulat6(ll.lng()) })))
    const l = [
      path.addListener('set_at', kirim),
      path.addListener('insert_at', kirim),
      path.addListener('remove_at', kirim),
      poli.addListener('contextmenu', (e: google.maps.PolyMouseEvent) => {
        if (e.vertex != null && path.getLength() > 3) path.removeAt(e.vertex)
      }),
    ]
    return () => {
      l.forEach((x) => x.remove())
      poli.setMap(null)
    }
  }, [map, maps])
  return null
}
