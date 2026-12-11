# Arah desain: Website Dusun Susukan 1

Tata letak dan bentuk mengikuti desain awal dari Figma (tombol pil, kartu bersudut besar, label kecil berkapital).
Warnanya memakai palet hijau padi yang lebih cerah dan segar.

## Warna

| Peran | Terang | Gelap | Pemakaian |
|---|---|---|---|
| Hijau padi | `#1d7a3e` | `#5fcf86` | Tombol, tautan, ikon. Kontras dengan teks putih 5,4:1. |
| Hijau daun tua | `#0f3b22` | `#0b2416` | Latar hero dan footer. |
| Kuning padi | `#f5c518` | `#f5c518` | Aksen kecil saja (variabel `--color-bg-sun`). |
| Netral | kertas `#fbfaf3`, permukaan `#ffffff`, teks `#15241b` / `#4f5f54` | `#0e1711`, `#16251b`, `#eaf2ea` / `#a3b5a8` | Latar dan teks. |

Warna penanda peta (hijau, oranye, biru) berasal dari papan peta, jadi bukan bagian dari palet antarmuka.

## Tipografi

- Inter untuk teks.
- Plus Jakarta Sans untuk judul.

## Bentuk

- Radius: 12px, 20px, dan 28px.
- Tombol dan chip berbentuk pil.
- Kartu memakai bayangan halus.

## Responsif

Sudah dicek tanpa geser ke samping di lebar 360, 768, 1024, dan 1366px.

- **Header:** di HP, saklar mode berupa satu tombol bulat agar nama dusun tidak terpotong.
- **Pintasan di Beranda:**
  - HP: 2×2.
  - Tablet dan laptop kecil: 4 sebaris.
  - Layar lebar (≥1280px): bar mengambang.
- **Peta:** di HP peta tampil di atas, daftar tempat di bawahnya dan bisa di-scroll.
