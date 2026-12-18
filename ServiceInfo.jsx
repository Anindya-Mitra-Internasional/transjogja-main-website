import React, { useState } from 'react'
import { trialStops } from './trial'
import { mapUrl } from './routes'
import { Icon } from './Icons'

function Trial() {
  const [inbound, setInbound] = useState(false)
  const path = inbound ? [...trialStops].reverse() : trialStops
  return <details className="trial">
    <summary><b>L2</b> Arsip uji coba Giwangan – Imogiri <Icon name="expand" /></summary>
    <p>16 November – 16 Desember 2026 · 05.30–20.30 · Gratis</p>
    <p>Dua bus listrik Wintrone dan INVI melayani masa uji coba. Belum ada konfirmasi layanan setelah periode tersebut.</p>
    <div className="switches">
      <button aria-pressed={!inbound} onClick={() => setInbound(false)}>Ke Imogiri</button>
      <button aria-pressed={inbound} onClick={() => setInbound(true)}>Ke Giwangan</button>
    </div>
    <ol>
      {path.map(([name, outward, back]) => {
        const [lat, lon] = inbound ? back : outward
        return <li key={name}>
          <a href={mapUrl({ lat, lon })} target="_blank" rel="noreferrer">{name} <Icon name="external" size={13} /></a>
        </li>
      })}
    </ol>
    <a className="inline" href="/uji-coba-l2.pdf" target="_blank" rel="noreferrer">Peta uji coba L2 <Icon name="external" size={16} /></a>
  </details>
}

export function ServiceInfo() {
  return <>
    <section id="info">
      <div className="wrap">
        <small className="eyebrow"><Icon name="clock" size={18} /> Tarif & jam layanan</small>
        <h2>Sebelum berangkat.</h2>
        <div className="fares">
          <div>
            <Icon name="clock" size={26} />
            <h3>05.30 – 20.30</h3>
            <p>Waktu layanan adalah estimasi. Saat jam layanan berakhir, bus berhenti di halte terdekat.</p>
          </div>
          <div>
            <Icon name="fare" size={26} />
            <h3>Rp2.700</h3>
            <p>Untuk pembayaran dengan QRIS atau kartu. Tarif tunai Rp3.500.</p>
          </div>
          <div>
            <Icon name="transfer" size={26} />
            <h3>90 menit</h3>
            <p>Transit gratis sejak tiket dibeli. Khusus di halte transit, pindah bus gratis tanpa batas waktu.</p>
          </div>
        </div>
        <p className="source">Mengacu pada peta 1 November 2026. Tarif dan waktu layanan dapat berubah.</p>
        <Trial />
      </div>
    </section>
    <section className="wrap app" id="aplikasi">
      <div>
        <small className="eyebrow"><Icon name="pin" size={17} /> Aplikasi Trans Jogja</small>
        <h2>Busnya sudah di mana?</h2>
        <p>Pantau posisi bus lewat aplikasi Trans Jogja.</p>
        <div className="stores">
          <a href="https://play.google.com/store/apps/details?id=ngi.transjogja.apppublic" target="_blank" rel="noreferrer">Google Play <Icon name="external" size={16} /></a>
          <a href="https://apps.apple.com/id/app/trans-jogja/id1495791016" target="_blank" rel="noreferrer">App Store <Icon name="external" size={16} /></a>
        </div>
      </div>
      <div className="contacts">
        <h3>Hubungi Trans Jogja</h3>
        <a href="tel:+6281904020535">0819 0402 0535 <Icon name="external" size={18} /></a>
        <a href="https://www.instagram.com/transjogja_official/" target="_blank" rel="noreferrer">@transjogja_official <Icon name="external" size={18} /></a>
      </div>
    </section>
  </>
}
