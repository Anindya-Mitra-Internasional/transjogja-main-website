# Panduan desain Trans Jogja

[Galeri tampilan](README.md#tampilan) · [Pengujian](docs/PENGUJIAN.md)

## Tampilan saat ini

- Gunakan Plus Jakarta Sans dari [public/fonts](public/fonts/) dengan fallback sans-serif. Judul utama memakai bobot 800.
- Gunakan variabel tema di [style.css](style.css). Hijau `#0e4a31` menjadi warna utama, kuning `#fdc421` menandai aksi, dan krem `#fffdf6` menjadi latar mode terang.
- Pertahankan nomor dan warna jalur. Pastikan teks tetap terbaca di tema terang dan gelap.
- Tab yang mewakili bagian aktif memakai `aria-current="location"`. Pertahankan indikator fokus untuk pengguna keyboard.
- Pada lebar hingga 1120 piksel, navigasi berpindah ke menu ringkas. Cek agar kontrol dan tabel dapat dibaca tanpa menggulir secara horizontal.
- Panorama berukuran 5400 × 600 dan bus 1200 × 440. Jika ilustrasi diganti, periksa titik pusat jendela, posisi ban, dan koordinat papan Malioboro di [Scenery.jsx](Scenery.jsx).

## Interaksi

- Sinkronkan bus dan latar dengan guliran tanpa mengambil alih roda atau sentuhan. Sediakan tautan langsung ke jalur dan hormati prefers-reduced-motion.
- Gerakkan kota lebih cepat daripada gunung. Saat bus berhenti, tampilkan halte dan tautan ke jalur yang melaluinya. Pertahankan akses pencarian saat animasi dinonaktifkan.
- Cari berdasarkan nomor jalur atau nama halte. Ketika berpindah jalur, fokuskan halte penghubung dan tampilkan jalur asal.
- Konfirmasikan tarif, jadwal, dan status layanan kepada operator sebelum memperbarui informasi.


## Referensi awal

Referensi dari [VoltAgent](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc/design-md).

- Uber untuk ilustrasi kota, navigasi ringkas dan tombol berbentuk kapsul.
- Wise untuk judul tebal, aksen hijau limau #beff71 dan kartu putih di atas hijau muda.
- Airbnb untuk kolom pencarian membulat dengan ikon dan ruang sentuh lebar.
