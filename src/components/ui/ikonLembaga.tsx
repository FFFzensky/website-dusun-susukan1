import { GraduationCap, Heart, Home, Sprout, Store, Users, type LucideIcon } from 'lucide-react'
import type { Lembaga } from '../../data/konten'

export const ikonLembaga: Record<Lembaga['ikon'], { Icon: LucideIcon; label: string }> = {
  heart: { Icon: Heart, label: 'Hati (kesehatan/PKK)' },
  users: { Icon: Users, label: 'Orang (pemuda/warga)' },
  sprout: { Icon: Sprout, label: 'Tunas (pertanian)' },
  home: { Icon: Home, label: 'Rumah' },
  graduation: { Icon: GraduationCap, label: 'Toga (pendidikan)' },
  store: { Icon: Store, label: 'Toko (usaha)' },
}
