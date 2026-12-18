# Trans Jogja

Referensi dari [VoltAgent](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc/design-md) tersedia di .design/awesome-design-md/design-md/.

- Uber untuk ilustrasi kota, navigasi ringkas dan tombol berbentuk kapsul.
- Wise untuk judul tebal, aksen hijau limau #beff71 dan kartu putih di atas hijau muda.
- Airbnb untuk kolom pencarian membulat dengan ikon dan ruang sentuh lebar.

## Hierarki

- Utamakan satu adegan selebar layar, satu judul pendek dan satu aksi utama. Gunakan ilustrasi lokal Merapi, Tugu dan bus.
- Gunakan Arial atau sans-serif sistem. Judul pembuka memakai bobot tebal dan jarak huruf rapat.
- Gunakan hijau gelap #103e35 untuk teks dan tombol, krem #faf9f1 untuk latar, hijau #008358 untuk aksen. Ambil warna jalur dari routes.js dan selalu sertakan nomor jalur.
- Beri ruang antarbagian. Gunakan garis tipis untuk membedakan kartu dan hindari bayangan dekoratif.

## Interaksi

- Sinkronkan bus dan latar dengan guliran tanpa mengambil alih roda atau sentuhan. Sediakan tautan langsung ke jalur dan hormati prefers-reduced-motion.
- Gerakkan kota lebih cepat daripada gunung. Saat bus berhenti, tampilkan halte dan tautan ke jalur yang melaluinya. Pertahankan akses pencarian saat animasi dinonaktifkan.
- Cari berdasarkan nomor jalur atau nama halte. Ketika berpindah jalur, fokuskan halte penghubung dan tampilkan jalur asal.
- Tampilkan status simulasi sampai data terverifikasi. Jangan mengarang tarif, jadwal atau status layanan.

