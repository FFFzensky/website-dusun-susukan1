# Menyambungkan ke Firebase (database & hosting gratis)

Tanpa langkah ini `npm run dev` tetap jalan dalam **mode demo** (data hanya tersimpan di browser), tetapi `npm run build` akan gagal supaya mode demo tidak pernah terbit ke publik.

## 1. Buat proyek Firebase

1. Buka <https://console.firebase.google.com> → **Add project** (paket gratis *Spark*, tidak perlu kartu kredit).
2. **Build → Firestore Database → Create database** → pilih lokasi `asia-southeast2 (Jakarta)` → *production mode*.
3. **Build → Authentication → Get started → Email/Password → Enable**.
4. **Project settings → Your apps → Web (`</>`)** → daftarkan app, salin nilai `apiKey`, `authDomain`, `projectId`, `appId`.

## 2. Isi konfigurasi

Salin `.env.example` menjadi `.env.local`, lalu isi:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```

Ganti juga `demo-susukan1` di `.firebaserc` dengan `projectId` Anda.

## 3. Buat akun teknisi pertama

1. **Authentication → Users → Add user** → isi email & kata sandi teknisi.
2. Salin **User UID** akun itu.
3. **Firestore → Start collection** → nama koleksi `admins` → *Document ID* = UID tadi → tambah field:
   - `nama` (string), mis. `Teknisi`
   - `email` (string), email akun itu
   - `peran` (string) = `teknisi`
   - `aktif` (boolean) = `true`

Akun berikutnya dibuat teknisi dari website: **/login → Kelola akun → Tambah akun**.

| Peran | Mengubah isi website | Mengelola akun |
|---|---|---|
| Admin dusun | Ya | Tidak |
| Teknisi | Ya | Ya |

- Satu akun boleh dipakai di banyak perangkat sekaligus.
- Akun tidak dihapus, tapi dinonaktifkan: semua perangkatnya langsung keluar dan bisa diaktifkan lagi.
- Akun yang tidak ada di koleksi `admins` tidak bisa masuk atau mengubah data.

## 4. Pasang aturan keamanan & deploy

```bash
npx firebase login
npx firebase deploy --only firestore:rules
npm run deploy          # build + upload website ke Firebase Hosting
```

Website tampil di `https://<projectId>.web.app`. Login admin di `/login`.

Setelah login pertama kali, isi website lewat menu admin. Bagian yang belum diisi tidak tampil di website. Kalau database masih berisi data contoh, hapus lewat **Pengaturan → Database → Hapus data contoh**.

## 5. Domain sendiri (mis. www.susukan1.my.id)

**Hosting → Add custom domain** → masukkan `www.susukan1.my.id` → ikuti petunjuk menambah record DNS di tempat membeli domain.
Halaman publik dan admin ada di domain yang sama (`/` dan `/login`).

## Uji coba di komputer sendiri (tanpa akun Firebase)

Butuh Java 21+.

```bash
npm run emulator        # Firestore + Auth emulator, panel di http://127.0.0.1:4000
```

Buat `.env.emulator.local` berisi `VITE_FIREBASE_PROJECT_ID=demo-susukan1` dan `VITE_FIREBASE_EMULATOR=true`, lalu `npm run dev -- --mode emulator`.
Buat akun & dokumen `admins` lewat panel emulator.

> Di Windows dengan nama user yang mengandung spasi, emulator Firestore bisa gagal start. Atasi dengan
> `set JAVA_TOOL_OPTIONS=-Djdk.net.unixdomain.tmpdir=C:\tmp` (buat folder `C:\tmp` dulu) sebelum `npm run emulator`.
