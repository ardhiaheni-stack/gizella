# Cara Deploy Gizella Bouquet (dengan sinkronisasi bersama)

Situs ini sekarang butuh deploy lewat **GitHub**, bukan drag-and-drop
zip langsung ke Netlify. Ini supaya Netlify bisa memasang satu
komponen kecil (Netlify Functions + Blobs) yang membuat perubahan
admin langsung tampil untuk SEMUA pengunjung — bukan cuma di browser
admin sendiri.

Ikuti langkah ini sekali saja:

## 1. Buat akun GitHub (kalau belum punya)
Daftar gratis di https://github.com

## 2. Buat repository baru
- Klik tombol **+** di kanan atas → **New repository**
- Beri nama, misalnya `gizella-bouquet`
- Klik **Create repository**

## 3. Upload semua file di folder ini
- Di halaman repository, klik **"uploading an existing file"**
- Drag & drop SEMUA isi folder ini (termasuk folder `netlify` dan `assets`,
  file `index.html`, `netlify.toml`, `package.json`)
- Klik **Commit changes**

## 4. Sambungkan ke Netlify
- Buka situs Netlify kamu yang sudah ada (gizellabouquetboyolali)
- Masuk ke **Site settings → Build & deploy → Continuous deployment**
- Klik **Link repository** / **Link site to Git**
- Pilih repository `gizella-bouquet` yang baru dibuat
- Build command: `npm install` (sudah otomatis terisi dari netlify.toml)
- Publish directory: `.` (sudah otomatis terisi)
- Klik **Deploy**

Netlify akan otomatis memasang dependency dan mengaktifkan Functions.
Tunggu sampai status deploy jadi **Published** (biasanya 1-2 menit).

## 5. Cek hasilnya
- Buka situsnya, login admin (`inez` / `1234`)
- Kartu di atas panel admin harus berubah jadi:
  **"✓ Sinkronisasi otomatis aktif."**
- Edit salah satu produk, tekan Simpan
- Buka situs dari browser/perangkat LAIN → perubahan harus sudah tampil

## Kalau butuh update konten lagi nanti
Setiap kali saya (Claude) membuatkan revisi baru, kamu tinggal upload
ulang file yang berubah ke repository GitHub yang sama (lewat tombol
"Add file → Upload files" di GitHub) — Netlify akan otomatis
mendeploy ulang setiap ada perubahan di repo.
