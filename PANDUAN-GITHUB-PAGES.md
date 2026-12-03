# Hosting di GitHub Pages dengan domain `susukan1.web.id`

Website ini React + Vite — hasil `npm run build` hanya file statis, jadi cocok di GitHub Pages (gratis, tanpa batas kuota praktis).
Firestore tetap dipakai sebagai database; yang berpindah hanya tempat menaruh file website (dari Firebase Hosting ke GitHub Pages).

Yang sudah disiapkan di repo ini:

| File | Gunanya |
| --- | --- |
| `.github/workflows/deploy.yml` | Setiap `git push` ke `main` → build otomatis → website terbit |
| `public/CNAME` | Berisi `susukan1.web.id`, menahan setelan domain agar tidak hilang tiap deploy |
| Langkah `cp dist/index.html dist/404.html` | Agar URL seperti `/profil` atau `/kabar/xxx` tidak error 404 |

Sisanya tinggal 6 langkah di browser.

> **Tip urutan:** perubahan DNS (langkah 4) butuh waktu menyebar — 10 menit sampai 24 jam.
> Kalau ingin cepat selesai, kerjakan langkah 4 lebih dulu, baru 1–3, lalu 5–6.

---

## 1. Aktifkan GitHub Pages

1. Buka <https://github.com/FFFzensky/website-dusun-susukan1/settings/pages>
2. **Build and deployment → Source** → pilih **GitHub Actions** (bukan "Deploy from a branch").

> Repo harus **Public**. Kalau Private, GitHub Pages butuh langganan GitHub Pro.
> Cek di **Settings → General → Danger Zone → Change visibility**.

## 2. Isi konfigurasi Firebase sebagai Secrets

Nilai Firebase tidak ikut ter-commit (`.env.local` di-ignore), jadi harus diisi ke GitHub agar ikut saat build.

Buka **Settings → Secrets and variables → Actions → New repository secret**, buat 4 secret ini
(nilainya sama dengan isi `.env.local` Anda):

| Nama secret | Contoh isi |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `AIzaSy...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `dusun-susukan1.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `dusun-susukan1` |
| `VITE_FIREBASE_APP_ID` | `1:123456789:web:abc...` |

> Keempat nilai ini memang ikut terkirim ke browser pengunjung (begitu cara kerja Firebase Web SDK) —
> jadi bukan rahasia betulan. Keamanan data dijaga oleh `firestore.rules` + koleksi `admins`, bukan oleh nilai ini.

## 3. Push ke GitHub

```bash
git add .github public/CNAME PANDUAN-GITHUB-PAGES.md
git commit -m "hosting di github pages"
git push
```

Lihat prosesnya di tab **Actions**. Sekitar 1–2 menit sampai hijau.

Karena `public/CNAME` sudah ada, GitHub langsung menandai `susukan1.web.id` sebagai domain resmi situs ini
— alamat `fffzensky.github.io/website-dusun-susukan1/` akan dialihkan ke sana. Jadi **wajar kalau website
belum bisa dibuka sampai langkah 4 & 5 selesai**; bukan berarti build-nya gagal.

## 4. Arahkan DNS di DomaiNesia

Masuk <https://my.domainesia.com> → **Domain → Domain Saya** → pilih `susukan1.web.id` → **Kelola DNS** / **DNS Management**.

Pastikan dulu **Nameserver** domain memakai nameserver DomaiNesia (`ns1.domainesia.com`, `ns2.domainesia.com`),
kalau tidak, menu DNS Management tidak berpengaruh.

**Hapus** record `A` / `CNAME` / `ALIAS` lama untuk `@` (parking page DomaiNesia), lalu tambahkan:

| Type | Name / Host | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | 3600 |
| A | `@` | `185.199.109.153` | 3600 |
| A | `@` | `185.199.110.153` | 3600 |
| A | `@` | `185.199.111.153` | 3600 |
| CNAME | `www` | `fffzensky.github.io.` | 3600 |

Opsional (IPv6, boleh ditambah supaya lebih cepat di jaringan modern — jangan hapus record A di atas):

| Type | Name | Value |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

> Penting: di `@` **jangan** ada CNAME bersamaan dengan A record — sertifikat HTTPS GitHub bisa gagal terbit.

Cek hasilnya dari terminal (butuh beberapa menit sampai 24 jam):

```bash
nslookup susukan1.web.id
```

## 5. Daftarkan domain di GitHub + nyalakan HTTPS

1. Kembali ke **Settings → Pages → Custom domain**. Biasanya sudah terisi `susukan1.web.id` sendiri
   (dibaca dari `public/CNAME`). Kalau masih kosong, tulis `susukan1.web.id` → **Save**.
2. Tunggu tulisan *DNS check successful* (kalau masih gagal, DNS belum menyebar — tunggu lalu klik **Check again**).
3. Centang **Enforce HTTPS** (muncul setelah sertifikat terbit, biasanya 15 menit–1 jam).

## 6. Izinkan domain baru di Firebase (jangan dilewati)

Tanpa ini, login admin di `/login` akan gagal karena Firebase menolak domain yang tidak dikenal.

**Firebase Console → Authentication → Settings → Authorized domains → Add domain** → tambahkan:

- `susukan1.web.id`
- `www.susukan1.web.id`

---

## Setelah ini

- **Memperbarui website:** cukup `git push` ke `main`. Build & terbit otomatis.
- **Mengubah isi website:** lewat panel admin di `https://susukan1.web.id/login` — tidak perlu push, karena datanya di Firestore.
- **Firebase Hosting** tidak dipakai lagi. `npm run deploy` masih berfungsi kalau mau; `firebase deploy --only firestore:rules` tetap dipakai saat mengubah `firestore.rules`.

## Kalau bermasalah

| Gejala | Sebab & solusi |
| --- | --- |
| Halaman depan jalan, tapi `/profil` di-refresh → 404 | `404.html` tidak terbentuk. Cek langkah *Siapkan fallback SPA* di log Actions. |
| Actions merah: "Konfigurasi Firebase belum diisi" | 4 secret di langkah 2 belum diisi atau salah nama. Perbaiki lalu **Actions → Re-run jobs**. |
| Login admin gagal (`auth/unauthorized-domain`) | Langkah 6 belum dilakukan. |
| Gambar/CSS tidak muncul | Custom domain belum di-Save di langkah 5 sehingga situs dilayani di sub-path. Isi Custom domain. |
| Actions merah di tahap `npm run build` | Ada error TypeScript. Jalankan `npm run build` di komputer untuk melihat pesannya. |
| `Enforce HTTPS` masih abu-abu setelah > 24 jam | Ada record A/CNAME lain yang mengganggu di `@`. Hapus, lalu hapus & isi ulang Custom domain. |
