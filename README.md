# Trans Jogja

Situs informasi penumpang Trans Jogja dengan pencarian jalur dan halte, tarif, panduan transit, berita, serta panorama interaktif Yogyakarta. Dibangun dengan React dan Vite.

[Instalasi](#instalasi) · [Konten](docs/KONTEN.md) · [CMS FIMO](docs/CMS-FIMO.md) · [Deployment](docs/DEPLOYMENT.md) · [Kontribusi](CONTRIBUTING.md) · [Riwayat perubahan](CHANGELOG.md)

![Beranda Trans Jogja dengan bus di depan Candi Prambanan](docs/images/beranda.png)

> **Status: v1.0 (19 Desember 2026)** — animasi bus, layanan & tarif, pencarian rute/halte, galeri carousel, berita, komersial, career, profil & sejarah. Berita dan tarif tersambung ke CMS FIMO; statistik kunjungan agregat tercatat di FIMO. Staging: https://transjogja-website-staging.andhikafebry14-17b.workers.dev — target resmi `transjogja.anindya.co.id`.

## Apa yang bisa dilakukan penumpang?

- **Merencanakan perjalanan** — cari nomor jalur atau nama halte, lihat urutan pemberhentian, lalu pilih jalur lain di halte transit. Coba cari `Malioboro 1` dan buka jalur `1A`.
- **Menyiapkan pembayaran** — bandingkan tarif, cek harga dan saldo awal empat kartu langganan, lalu lihat tempat pembeliannya.
- **Mencari informasi layanan** — baca panduan transit dan ketentuan penumpang, unduh peta PDF, buka aplikasi, cek berita, atau hubungi layanan barang tertinggal.

Data jalur tersimpan di dalam proyek. Untuk estimasi kedatangan bus, pilih **Tentang → Aplikasi Trans Jogja**.

## Instalasi

Siapkan Git dan [Node.js](https://nodejs.org/) beserta npm. Proyek ini diuji dengan Node.js 24. Vite 8 mendukung Node.js 20 mulai 20.19 atau versi 22.12 ke atas.

```bash
git clone https://github.com/garulangit/transjogja-main-website.git
cd transjogja-main-website
npm ci
npm run dev
```

Buka alamat yang dicetak Vite, biasanya [localhost:5173](http://localhost:5173). Tekan **Ctrl+C** untuk menghentikan server. Aplikasi berjalan tanpa database, API key, atau berkas `.env`.

| Perintah | Hasil |
| --- | --- |
| `npm ci` | Memasang versi dependensi sesuai `package-lock.json` |
| `npm run dev` | Menjalankan server lokal dan memuat ulang perubahan |
| `npm test` | Memeriksa putaran jalur, cakupan halte, dan pilihan transit |
| `npm run build` | Membuat situs statis dalam `dist/` |
| `npx vite preview` | Menayangkan hasil build secara lokal, biasanya di port 4173 |

## Navigasi

**Beranda · Layanan · Rute · Berita · Komersial · Tentang**

**Layanan** menggabungkan panduan dan tarif dalam satu bagian di `/#layanan`. Tautan `/#tarif`, `/#panduan` dan `/#kartu` tetap dapat digunakan. **Rute** menuju pencarian di `/#jalur`. Satu-satunya submenu adalah **Tentang**, yang memuat Profil Perusahaan, Sejarah, Visi Misi, Bantuan, dan Aplikasi Trans Jogja.

## Tampilan

Gulir dari Prambanan menuju Tugu. Di tengah perjalanan, tampilan mendekati jendela bus dan memperlihatkan Jalan Malioboro. Jika pengurangan gerak aktif di perangkat, ilustrasi tetap diam.

| Kabin di Malioboro | Pencarian halte |
| --- | --- |
| ![Pegangan bus dan papan Jalan Malioboro](docs/images/malioboro.png) | ![Pilihan jalur melalui Malioboro 1](docs/images/jalur.png) |

| Mode gelap | Tarif | Kartu langganan |
| --- | --- | --- |
| ![Beranda ponsel dalam mode gelap](docs/images/ponsel.png) | ![Tabel tarif di ponsel](docs/images/tarif.png) | ![Harga dan saldo kartu langganan](docs/images/kartu.png) |

## Peta proyek

| Berkas | Fungsi |
| --- | --- |
| [index.html](index.html), [main.jsx](main.jsx) | Metadata halaman, tema, navigasi aktif, dan urutan bagian |
| [Scenery.jsx](Scenery.jsx), [scene.css](scene.css), [cabin.css](cabin.css) | Posisi bus, panorama, zoom, dan ayunan pegangan |
| [ServiceInfo.jsx](ServiceInfo.jsx), [service.js](service.js) | Informasi penumpang, berita, kontak, dan footer |
| [Journey.jsx](Journey.jsx), [routes.js](routes.js) | Pencarian, detail perjalanan, dan perpindahan jalur |
| [network.js](network.js), [sequences.js](sequences.js), [trial.js](trial.js) | Data halte, urutan perjalanan, dan arsip uji coba L2 |
| [style.css](style.css), [service.css](service.css), [dropdown.css](dropdown.css) | Tata letak responsif, tema, tombol, dan panel |
| [Icons.jsx](Icons.jsx), [BrandIcon.jsx](BrandIcon.jsx), [public/](public/) | Ikon, ilustrasi, font, gambar kartu, dan peta PDF |

## Dokumentasi

- [Mengubah berita, tarif, kontak, dan jalur](docs/KONTEN.md)
- [Menyiapkan hosting dan memulihkan versi sebelumnya](docs/DEPLOYMENT.md)
- [Panduan desain](DESIGN.md) dan [pengujian tampilan](docs/PENGUJIAN.md)
- [Kontribusi](CONTRIBUTING.md) dan [riwayat perubahan](CHANGELOG.md)

Data jaringan diadaptasi dari [Transport for Yogyakarta](https://s.id/TransitMapYK), edisi 1 November 2026, CC BY-SA. Lihat [catatan sumber dan verifikasi](docs/KONTEN.md#jalur-dan-halte).
