[README](../README.md) · [Pengujian](PENGUJIAN.md)

# Menerbitkan situs

Target yang direncanakan adalah `https://transjogja.anindya.co.id/`. Konfirmasi penyedia hosting, direktori web subdomain, dan pengelola DNS sebelum mengubah layanan yang sedang berjalan.

## Siapkan versi produksi

Dari direktori proyek yang berisi `package.json`, jalankan langkah berikut.

```bash
git rev-parse --short HEAD
npm ci
npm test
npm run build
npx vite preview
```

Catat ID commit dan buka alamat pratinjau dari terminal. Ikuti [daftar uji](PENGUJIAN.md), lalu hentikan pratinjau dengan **Ctrl+C**. Vite Preview hanya dipakai untuk pemeriksaan lokal.

## Pilih cara publikasi

| Pengaturan | Hosting dengan integrasi Git |
| --- | --- |
| Branch produksi | `main` |
| Direktori proyek | Akar repositori |
| Node.js | 24 |
| Instalasi | `npm ci` |
| Build | `npm run build` |
| Direktori keluaran | `dist` |

Untuk hosting dengan panel berkas atau SFTP, bangun situs di komputer pengembang. Simpan salinan versi yang sedang berjalan. Unggah **isi** `dist/` ke direktori web khusus subdomain sehingga `index.html` berada tepat di akarnya. Unggah aset lebih dahulu, kemudian `index.html`. Server cukup menyajikan berkas statis melalui HTTPS.

Jalur gambar, font, dan PDF diawali `/`. Jika situs harus disajikan dari subdirektori, sesuaikan konfigurasi Vite dan jalur absolut di JSX serta CSS terlebih dahulu.

## Verifikasi dan pemulihan

- Periksa sertifikat HTTPS serta tampilan `/`, `/#kartu` dan `/#jalur`. Buka `/peta-jaringan.pdf` dan pastikan gambar kartu termuat.
- Jika halaman kosong, cek apakah `/assets/` berada sejajar dengan `index.html` dan berkas JavaScript dapat diakses. Pastikan cache HTML tidak menunjuk ke aset versi lama.
- Jika ada masalah, pilih rilis sebelumnya di panel hosting atau pulihkan satu set lengkap berkas dari cadangan. Verifikasi halaman yang sama setelah pemulihan.
