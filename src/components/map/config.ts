/** Kunci Google Maps dari `.env.local` / secret GitHub. Kosong = peta memakai gambar papan peta. */
export const kunciGoogleMaps: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''
/** Map ID wajib untuk penanda kustom (AdvancedMarker). DEMO_MAP_ID cukup untuk mulai. */
export const mapIdGoogle: string = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'
export const googleMapsAktif = kunciGoogleMaps.trim() !== ''
