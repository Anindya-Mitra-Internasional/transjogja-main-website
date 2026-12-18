# Kontribusi

Mulai dari [instalasi lokal](README.md#instalasi). Gunakan [panduan konten](docs/KONTEN.md) untuk pembaruan layanan dan [panduan desain](DESIGN.md) untuk perubahan antarmuka.

1. Perbarui `main` dengan `git pull --ff-only`. Buat branch kerja singkat, misalnya `git switch -c fix/tarif-kartu`.
2. Batasi perubahan pada satu tujuan. Untuk informasi layanan, catat sumber dan tanggal berlakunya dalam deskripsi perubahan.
3. Jalankan `npm test`, `npm run build`, dan [pemeriksaan manual](docs/PENGUJIAN.md) yang relevan. Sertakan tangkapan layar desktop dan ponsel jika tampilan berubah.
4. Periksa `git diff --check` dan `git status`. Hindari menyertakan kredensial, data pribadi penumpang, `node_modules/`, atau `dist/`.
5. Ajukan pull request ke `main` dengan ringkasan dampak dan hasil uji. Setelah digabung, hapus branch kerja yang sudah selesai.

Perbarui [riwayat perubahan](CHANGELOG.md) bila perilaku situs berubah.
