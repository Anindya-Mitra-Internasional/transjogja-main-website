export const hours = '05.30–20.30 WIB'
export const transitMinutes = 90
export const childTicket = { age: 3, height: 90 }
export const passDurations = ['1 hari', '3 hari', '1 minggu', '2 minggu']
export const baggageSize = '50 × 30 × 80 cm'

// Urutkan dari yang terbaru. Format setiap entri { date: 'YYYY-MM-DD', title, body }.
export const news = [
  { date: '2026-05-31', title: 'Trans Jogja Run 2026 di Jogja Expo Center',
    image: 'run26', alt: 'Poster Trans Jogja Run 2026',
    body: 'Setelah nomor 5K di Kridosono tahun lalu, edisi 2026 menghadirkan dua pilihan jarak di JEC, yaitu 5K dan 10K.' },
  { date: '2025-02-23', title: 'Lari 5K dari Stadion Kridosono',
    image: 'run25', alt: 'Poster Trans Jogja Run 2025',
    body: 'Trans Jogja Run 2025 mengajak warga menjelajahi pusat kota Yogyakarta dengan berlari sejauh lima kilometer dari Stadion Kridosono.' },
  { title: 'Mengenal QRIS Tap di Trans Jogja',
    image: 'qris', alt: 'Peluncuran Jelajah QRIS Tap Nasional',
    body: 'Dalam agenda Jelajah QRIS Tap Nasional, Trans Jogja memperkenalkan pembayaran dengan mendekatkan ponsel ke pembaca NFC. Tanyakan ketersediaannya kepada petugas sebelum naik.' },
]

const specialCard = { price: 30000, balance: 20000 }
export const fares = [
  { type: 'Tunai', regular: 3500, electric: null },
  {
    type: 'Nontunai', regular: 2700, electric: 2700,
    card: { id: 'reguler', name: 'Reguler', price: 50000, balance: 50000, holder: 'Untuk umum' },
  },
  {
    type: 'Pelajar', regular: 500, electric: 500, note: 'Kartu Khusus Pelajar (KKP)',
    card: { ...specialCard, id: 'pelajar', name: 'Kartu Khusus Pelajar (KKP)',
      holder: 'Untuk pelajar SD hingga SMA. Mahasiswa tidak termasuk.' },
  },
  {
    type: 'Lansia', regular: 2000, electric: 2000, note: 'Kartu khusus merah',
    card: { ...specialCard, id: 'lansia', name: 'Kartu lansia', holder: 'Untuk lansia' },
  },
  {
    type: 'Penyandang disabilitas', regular: 2000, electric: 2000, note: 'Kartu khusus kuning',
    card: { ...specialCard, id: 'disabilitas', name: 'Kartu disabilitas', holder: 'Untuk penyandang disabilitas' },
  },
]

export const cards = fares.filter(fare => fare.card).map(({ card, regular }) => ({ ...card, fare: regular }))

export const salesStops = ['Jombor', 'Pakem', 'Taman Pintar', 'Palbapang', 'Amplaz', 'Bandara Adisutjipto', 'Giwangan']
export const rupiah = value => 'Rp' + value.toLocaleString('id-ID')

const displayNumber = '+62 819-0402-0535'
const number = displayNumber.replace(/[^0-9]/g, '')
const email = address => ({ icon: 'mail', label: address, href: 'mailto:' + address })
const phone = local => ({ icon: 'phone', label: local, href: 'tel:+62' + local.slice(1).replace('-', '') })

export const links = {
  play: { icon: 'play', label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=ngi.transjogja.apppublic' },
  apple: { icon: 'apple', label: 'App Store', href: 'https://apps.apple.com/id/app/trans-jogja/id1495791016' },
  lost: { icon: 'bag', label: 'Cek barang tertinggal', href: 'https://drive.google.com/drive/folders/1jZbkoQBfBBKuUPXAUBcPx5wXmcVH1_md' },
  whatsapp: { icon: 'whatsapp', label: 'WhatsApp · ' + displayNumber, href: 'https://wa.me/' + number },
  sms: { icon: 'message', label: 'SMS · ' + displayNumber, href: 'sms:+' + number },
  feedback: email('transjogja@anindya.co.id'),
  office: [phone('0274-451034'), phone('0274-451035'), email('sekretariat@anindya.co.id'), email('pt.anindya@gmail.com')],
  instagram: { icon: 'instagram', label: '@transjogja_official', href: 'https://www.instagram.com/transjogja_official/' },
  website: { icon: 'globe', label: 'Trans Jogja', href: 'https://transjogja.anindya.co.id/' },
  company: { icon: 'globe', label: 'PT Anindya Mitra Internasional', href: 'https://anindya.co.id/' },
}

export const officeAddress = 'Kompleks JEC, Jl. Janti Km 4, Gedongkuning, Banguntapan, Bantul, D.I. Yogyakarta 55198.'
