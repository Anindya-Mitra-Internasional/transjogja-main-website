---
name: scroll-storytelling
description: Gunakan saat mengubah gerak bus atau panorama Trans Jogja yang mengikuti guliran halaman.
---

# Posisi bus dan panorama

1. Ukur bingkai dan kedua gambar setelah dimuat. Hitung ulang saat ukuran bingkai atau orientasi berubah. Jaga rasio `viewBox` dengan mengatur satu dimensi. Potong luapan di bingkai ilustrasi.
2. Ukur awal dan akhir rentang gulir dalam piksel CSS. Gunakan satu sumber progres untuk kedua arah.

```js
const span = Math.max(1, endScroll - startScroll)
const progress = Math.min(1, Math.max(0, (scrollY - startScroll) / span))
const distance = Math.max(0, panoramaWidth - frameWidth)
const x = -progress * distance
```

3. Terapkan `x` melalui translasi horizontal panorama. Di `coach.svg`, titik terbawah ban termasuk garis tepi berada di y = 418,5 dari 440. Di `panorama.svg`, garis kuning dan marka putus-putus berada di y = 498 dan 565 dari 600. Posisikan ban di antara keduanya. Ukur ulang jika SVG diganti.
4. Pertahankan guliran alami. Perbarui transformasi lewat `requestAnimationFrame` dan bersihkan listener, pengamat ukuran serta frame terjadwal saat komponen dilepas.
5. Saat jarak geser nol, gambar gagal dimuat atau pengguna meminta pengurangan gerak, hilangkan rentang gulir tambahan. Pertahankan akses ke tombol dan informasi layanan.

## Pemeriksaan

Gulir maju lalu mundur dengan interval 25% dari awal hingga akhir. Bandingkan posisi pada progres yang sama. Pastikan ban menapak, jam Malioboro bulat dan jalan tersambung setelah rotasi layar. Ulangi dengan pengurangan gerak untuk memeriksa adegan statis.
