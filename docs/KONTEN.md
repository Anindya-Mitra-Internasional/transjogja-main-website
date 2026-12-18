[Beranda dokumentasi](../README.md) · [Pengujian](PENGUJIAN.md) · [Deployment](DEPLOYMENT.md)

# Memperbarui konten

Konten disimpan di repositori. Situs belum memiliki CMS atau halaman admin. Jika menggunakan editor GitHub, buka berkas yang dituju, pilih ikon pensil, simpan perubahan di branch kerja, lalu periksa pratinjau sebelum menggabungkannya. Situs produksi perlu dibangun ulang setelah perubahan.

## Berita dan pemberitahuan

Di [service.js](../service.js), cari `export const news`. Tambahkan entri di awal daftar. Untuk foto, letakkan gambar WebP di `public/media/` dan isi `image` dengan nama berkas tanpa ekstensi serta `alt` dengan deskripsi. Contoh berikut hanya untuk pengujian lokal.

```js
export const news = [
  {
    date: '2026-11-01',
    title: 'Contoh pemberitahuan',
    body: 'Tuliskan perubahan layanan, waktu berlaku, dan pilihan perjalanan di sini.'
  }
]
```

Letakkan berita terbaru paling atas. Gunakan tanggal `YYYY-MM-DD` dan teks biasa. Situs menampilkan tanggal dalam bahasa Indonesia. Tanggal tidak menjadwalkan publikasi. Semua entri tampil setelah versi baru diterbitkan.

Buka `/#berita` untuk memeriksa hasilnya. Daftar kosong menampilkan pesan bahwa belum ada berita dan tautan Instagram.

## Informasi penumpang

| Perubahan | Lokasi di [service.js](../service.js) |
| --- | --- |
| Jam operasi dan durasi transit | `hours` dan `transitMinutes` |
| Tarif reguler dan listrik | `fares`, kolom `regular` dan `electric` |
| Kartu langganan | `card.name`, `holder`, `price`, `balance` pada entri tarif |
| Tempat penjualan dan durasi Travel Pass | `salesStops` dan `passDurations` |
| Tiket anak dan ukuran barang | `childTicket` dan `baggageSize` |
| Kontak dan tautan aplikasi | `displayNumber`, `links`, dan `officeAddress` |

Masukkan rupiah sebagai bilangan bulat, misalnya `3500`. Tarif listrik yang belum tersedia memakai `null`. Biaya per perjalanan kartu mengikuti tarif reguler pada baris yang sama. Jika mengganti gambar, cocokkan nama `public/cards/<id>.png` dengan `card.id`. Periksa tabel di `/#tarif` dan panel di `/#kartu`.

Teks petunjuk lengkap dan catatan tarif berada di [ServiceInfo.jsx](../ServiceInfo.jsx). Bila tarif tunai L-1 sudah tersedia, perbarui juga catatan di bawah tabel.

## Jalur dan halte

[Peta jaringan](../public/peta-jaringan.pdf) karya [Transport for Yogyakarta](https://s.id/TransitMapYK), edisi 1 November 2026, berlisensi CC BY-SA. Tim menyalin nama, koordinat, dan urutan perjalanan dari peta. ID internal mengikuti indeks tautan peta. Urutan halte masih perlu dikonfirmasi dengan operator.

1. Periksa nama dan koordinat di [network.js](../network.js). Pertahankan ID yang masih dipakai.
2. Periksa arah dan urutan ID di [sequences.js](../sequences.js). Sebuah halte bisa dilalui beberapa kali.
3. Perbarui nomor, asal, tujuan, selang waktu, dan warna di [routes.js](../routes.js). Arsip L2 menggunakan [trial.js](../trial.js) dan [PDF terpisah](../public/uji-coba-l2.pdf).
4. Jalankan `npm test`. Jika jumlah jalur berubah, cocokkan dengan sumber sebelum memperbarui angka di [routes.test.js](../routes.test.js). Uji pencarian dan perpindahan jalur di `/#jalur`.
