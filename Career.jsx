import React from 'react'
import { links } from './service'
import { Icon } from './Icons'

const roles = [
  ['bus', 'Pramudi', 'Mengemudikan armada dan menjaga keselamatan perjalanan.'],
  ['pin', 'Petugas halte', 'Melayani penumpang dan mencatat waktu kedatangan bus.'],
  ['rules', 'Mekanik', 'Merawat dan memastikan armada siap beroperasi setiap hari.'],
  ['briefcase', 'Staf operasional & administrasi', 'Mengelola jadwal, data layanan, dan administrasi perusahaan.'],
]

export function Career() {
  return <section id="career">
    <div className="wrap showcase">
      <div>
        <span className="eyebrow">Career</span>
        <h2>Berkarier bersama Trans Jogja.</h2>
        <p>PT Anindya Mitra Internasional (Perseroda) melalui Unit Transportasi mengelola layanan Trans Jogja untuk warga Yogyakarta. Kesempatan berkarier terbuka untuk posisi operasional di lapangan maupun administrasi di kantor.</p>
        <p>Informasi lowongan resmi diumumkan melalui kanal resmi PT AMI dan Trans Jogja. Proses rekrutmen tidak dipungut biaya — hati-hati terhadap pihak yang mengatasnamakan Trans Jogja dan meminta pembayaran.</p>
        <a className="cta" href={links.office[2].href + '?subject=Informasi%20Career%20Trans%20Jogja'}>Tanya informasi career <Icon name="external" size={16} /></a>
      </div>
      <ul className="roles">
        {roles.map(([icon, title, desc]) => <li key={title}>
          <Icon name={icon} size={24} />
          <div><strong>{title}</strong><span>{desc}</span></div>
        </li>)}
      </ul>
    </div>
  </section>
}
