---
name: visual-qa
description: Gunakan sebelum dan sesudah perubahan visual atau interaksi beranda Trans Jogja untuk menguji hasilnya di browser lokal.
---

# Pengujian beranda

1. Jalankan `npm run dev` dari akar repositori. Buka rute `/` melalui Playwright lokal di Chromium. Rekam kesalahan konsol, kegagalan permintaan dan respons HTTP bermasalah sejak sebelum navigasi.
2. Uji lebar 360, 390, 768, 1440 dan 1920 piksel. Tunggu `document.fonts.ready` dan pemuatan SVG. Ambil tangkapan layar awal dan akhir pada ukuran yang sama di luar repositori. Muat ulang lalu pastikan `/coach.svg` serta `/panorama.svg` termuat.
3. Uji progres gulir 0%, 25%, 50%, 75% dan 100% dalam kedua arah. Periksa roda, jam Malioboro, sambungan jalan setelah rotasi dan kemungkinan guliran horizontal. Ulangi dengan `reducedMotion` bernilai `reduce`.
4. Coba menu, tombol utama, panel panduan dan pencarian jalur dengan sentuhan dan keyboard. Periksa fokus, posisi judul setelah navigasi, keterbacaan tarif, gambar kartu, ikon dan tujuan tautan. Bandingkan mode terang dan gelap.
5. Jalankan `npm test`, `npm run build` dan lint bila tersedia di `package.json`. Perbaiki temuan lalu ulangi pemeriksaan terkait.

## Laporan

Lampirkan bukti tampilan desktop dan ponsel secara lokal tanpa menerbitkan pratinjau. Catat ukuran layar, temuan, perbaikan, hasil pengujian dan pemeriksaan yang masih terhalang.
