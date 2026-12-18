[README](../README.md) · [Kontribusi](../CONTRIBUTING.md)

# Pengujian sebelum rilis

Jalankan `npm test` lalu `npm run build`. Dua tes di [routes.test.js](../routes.test.js) memeriksa 20 putaran jalur, 519 titik, 517 tautan peta, dan delapan pilihan transit dari 1A di Malioboro 1, termasuk jalur 8. Angka tersebut menggambarkan data yang tersimpan di repo.

Jalankan `npx vite preview` untuk memeriksa tampilan. Gunakan layar desktop 1440 × 900 dan ponsel 390 × 844 sebagai acuan [galeri](../README.md#tampilan).

| Tindakan | Hasil yang diharapkan |
| --- | --- |
| Gulir dari awal ke tengah lalu kembali | Papan Jl. Malioboro terlihat dari kabin, pegangan berayun, dan bus kembali ke posisi awal |
| Klik **Rute**, lalu pindahkan kursor | Tab tetap aktif sampai pengguna berpindah bagian |
| Klik **Layanan** | Panduan dan tarif langsung terlihat dalam satu bagian tanpa submenu. Cek juga tautan langsung ke `/#panduan` dan `/#tarif` |
| Buka **Tentang** | Submenu berisi Profil Perusahaan, Sejarah, Visi Misi, Bantuan, dan Aplikasi Trans Jogja. Tiga pilihan pertama membuka panel yang dituju, dua lainnya menuju bagian terkait |
| Periksa header pada lebar 1120 dan 1121 piksel | Menu ringkas berganti menjadi enam tab yang tidak bertumpuk |
| Cari `Malioboro 1`, pilih 1A lalu 8 | Detail menampilkan halte perpindahan pada jalur 8 |
| Buka `/#kartu` langsung, lalu muat ulang | Panel terbuka dan empat gambar kartu tersedia |
| Buka **Cara transit**, klik area kosong, lalu ulangi dengan Escape saat fokus di panel | Panel menutup dengan kedua cara |
| Buka menu ponsel dan pilih **Berita** | Menu menutup dan bagian Berita terlihat |
| Ganti tema dan muat ulang | Pilihan tersimpan jika penyimpanan lokal tersedia |
| Aktifkan pengurangan gerak | Ilustrasi statis dan navigasi tetap berfungsi |
| Gunakan Tab dan Enter | Fokus terlihat dan kontrol bisa dioperasikan tanpa mouse |

Jika menemukan masalah, catat URL, ukuran layar, browser, langkah reproduksi, serta hasil aktual dan yang diharapkan.
