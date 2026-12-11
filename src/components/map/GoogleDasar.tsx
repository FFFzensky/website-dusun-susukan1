import { useEffect, type ReactNode } from 'react'
import { APIProvider, Map as PetaGoogle, useMap, useMapsLibrary, type MapProps } from '@vis.gl/react-google-maps'
import { kunciGoogleMaps, mapIdGoogle } from './config'
import { tengah, type Koordinat } from '../../lib/geo'
import { pusatDusun } from '../../data/konten'

/** Peta Google satelit + label (seperti tampilan "Satelit" di Google Maps). */
export function PetaSatelit({ batas, children, ...props }: MapProps & { batas: Koordinat[]; children?: ReactNode }) {
  return (
    <APIProvider apiKey={kunciGoogleMaps} language="id" region="ID">
      <PetaGoogle
        mapId={mapIdGoogle}
        defaultCenter={tengah(batas, pusatDusun)}
        defaultZoom={17}
        mapTypeId="hybrid"
        streetViewControl={false}
        mapTypeControl
        fullscreenControl
        {...props}
      >
        {children}
      </PetaGoogle>
    </APIProvider>
  )
}

/** Garis batas dusun putus-putus merah seperti di papan peta. */
export function GarisBatas({ batas, warna = '#ff2d2d' }: { batas: Koordinat[]; warna?: string }) {
  const map = useMap()
  const maps = useMapsLibrary('maps')
  useEffect(() => {
    if (!map || !maps || batas.length < 2) return
    const garis = new maps.Polyline({
      path: [...batas, batas[0]],
      strokeOpacity: 0,
      clickable: false,
      icons: [
        {
          icon: { path: google.maps.SymbolPath.CIRCLE, scale: 2.4, fillColor: warna, fillOpacity: 1, strokeOpacity: 0 },
          offset: '0',
          repeat: '10px',
        },
      ],
      map,
    })
    return () => garis.setMap(null)
  }, [map, maps, batas, warna])
  return null
}

/** Sesuaikan tampilan agar seluruh batas dusun terlihat (sekali saat peta siap). */
export function PasPadaBatas({ batas }: { batas: Koordinat[] }) {
  const map = useMap()
  const core = useMapsLibrary('core')
  useEffect(() => {
    if (!map || !core || batas.length < 3) return
    const b = new core.LatLngBounds()
    batas.forEach((k) => b.extend(k))
    map.fitBounds(b, 24)
    // sengaja hanya sekali per peta: pengguna bebas menggeser setelahnya
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, core])
  return null
}
