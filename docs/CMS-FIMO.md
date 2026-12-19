# Rencana penggunaan CMS FIMO

Website ini situs statis (React + Vite) tanpa backend sendiri. Kontennya
dikelola dari **FIMO Core Next** melalui modul **CMS Website** (headless CMS).

## Cara kerja

1. Editor mengubah konten di FIMO (menu CMS Website: Ringkasan, Konten,
   Rute & Tarif, Publikasi). Perubahan berstatus draft.
2. Klik **Terbitkan** membekukan snapshot berversi. Hanya snapshot terbit
   yang bisa dibaca publik; draft dan data internal FIMO tidak terekspos.
3. Website membaca snapshot dari API publik FIMO:
   `GET /api/public/cms/snapshot` (berita dan tarif sudah tersambung;
   halaman, galeri, rute menyusul bertahap). Bila API tidak terjangkau
   atau belum ada versi terbit, website menampilkan konten bawaan.
4. Statistik kunjungan/klik dikirim website ke
   `POST /api/public/cms/events` sebagai agregat per hari, tanpa data
   pribadi pengunjung. Origin pengirim harus terdaftar di konfigurasi
   server FIMO (`CMS_EVENT_ORIGINS`); domain resmi
   `https://transjogja.anindya.co.id` selalu diizinkan.
5. Alamat API diatur lewat `VITE_CMS_API_URL` saat build website.
   Tanpa variabel itu, website memakai alamat staging FIMO.

## Yang perlu disiapkan vendor/hosting

- Hosting statis untuk hasil `npm run build` (folder `dist/`), misalnya
  Cloudflare Workers/Pages. Tidak perlu server aplikasi atau database.
- Domain `transjogja.anindya.co.id` diarahkan ke hosting statis tersebut.
- Akses jaringan dari pengunjung ke API publik FIMO (HTTPS) untuk
  snapshot dan statistik. FIMO sendiri tetap tertutup untuk staf.
- Bila ingin konten tampil sebagai HTML statis penuh, aktifkan pemicu
  rebuild (deploy hook) di konfigurasi FIMO
  (`CMS_CLOUDFLARE_DEPLOY_HOOK`) agar setiap Terbitkan membangun ulang
  website. Tanpa itu pun website tetap mutakhir lewat pembacaan snapshot
  saat halaman dibuka.

## Batas tanggung jawab

- Vendor: hosting statis, DNS, sertifikat HTTPS, uptime etalase.
- Pengelola FIMO: isi konten, publikasi, statistik, API publik.
- Perubahan tampilan/fitur website tetap lewat repository ini
  (branch → peninjauan → merge ke `main` → deploy).
