# Arah desain: Website Dusun Susukan 1

Dibaca sebagai: website informasi publik dusun untuk warga dan pengunjung, dengan bahasa visual "papan desa" yang cerah dan segar.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Identitas

- **Sumber:** Papan Peta Informasi Susukan 1 (citra satelit, garis batas merah putus-putus, penanda tetes berkode hijau dan oranye) dan lanskap sawah Seyegan.
- **Motif:** garis putus-putus seperti garis batas dusun di papan peta. Dipakai sebagai garis bawah kata kunci di judul dan pembatas bagian. Tidak dipakai di tempat lain.
- **Suasana:** cerah, segar, ramah, mudah dibaca warga dari HP di luar ruangan.

## Warna (maksimal 2 inti + 1 aksen)

| Peran | Terang | Gelap | Alasan |
|---|---|---|---|
| Inti: hijau padi | `#1d7a3e` | `#5fcf86` | Warna sawah muda; tombol, tautan, ikon. Kontras putih 5,4:1. |
| Inti: hijau daun tua | `#0f3b22` | `#0b2416` | Latar hero dan footer, seperti daun di bayang pohon. |
| Aksen: kuning padi | `#f5c518` | `#f5c518` | Hanya di momen kunci: tombol utama di hero, motif garis putus-putus, penanda menu aktif. |
| Netral | kertas `#fbfaf3`, permukaan `#ffffff`, teks `#15241b` / `#4f5f54` | `#0e1711`, `#16251b`, `#eaf2ea` / `#a3b5a8` | Kertas hangat, bukan putih steril. |

Warna penanda peta (hijau, oranye, biru) adalah data dari papan peta, bukan bagian palet antarmuka.

## Tipografi

Plus Jakarta Sans untuk semua teks: huruf rancangan Indonesia (dibuat untuk identitas kota Jakarta), jelas di ukuran kecil, dan memberi rasa lokal.
Label kecil memakai huruf biasa (bukan kapital berjarak lebar).

## Bentuk

- Radius: 10px tombol dan isian, 14px kartu, 20px panel besar. Bentuk pil hanya untuk foto bulat orang.
- Bayangan hanya untuk elemen yang benar-benar melayang (modal, menu, label peta). Kartu datar dengan garis tepi.
- Tanpa efek kaca, glow, gradasi, atau latar pola.

## Gerak

Hanya transisi hover/fokus. Tidak ada animasi masuk atau berulang. Menghormati `prefers-reduced-motion`.
