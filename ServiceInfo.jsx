import React, { useState } from 'react'
import { trialStops } from './trial'
import { mapUrl } from './routes'
import { Brand, Icon } from './Icons'
import { BrandIcon } from './BrandIcon'
import { baggageSize, cards, childTicket, fares, links, news, officeAddress, passDurations,
  rupiah, salesStops, transitMinutes } from './service'

export function Trial() {
  const [inbound, setInbound] = useState(false)
  const path = inbound ? [...trialStops].reverse() : trialStops
  return <details className="trial">
    <summary><b>L2</b> Arsip uji coba Giwangan – Imogiri <Icon name="expand" /></summary>
    <div className="reveal">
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
    </div>
  </details>
}

export function Panel({ title, icon, id, children }) {
  return <details id={id} className="panel">
    <summary>
      {icon && <Icon name={icon} size={23} />}
      {title}
      <Icon name="expand" />
    </summary>
    <div className="reveal">
      <div className="panel-body">{children}</div>
    </div>
  </details>
}

function CardImage({ card, decorative = false }) {
  return <img src={'/cards/' + card.id + '.png'} loading="lazy"
    alt={decorative ? '' : card.name} width="180" height="115" />
}

export function Fares() {
  return <section id="tarif">
    <div className="wrap split" id="info">
      <h2>Tarif dan pembayaran</h2>
      <div className="fare-info">
        <table>
          <thead><tr><th scope="col">Per penumpang</th><th scope="col">Reguler</th><th scope="col">L-1</th></tr></thead>
          <tbody>{fares.map(({ type, regular, electric, note }) =>
            <tr key={type}>
              <th scope="row">{type}{note && <small>{note}</small>}</th>
              <td>{rupiah(regular)}</td>
              <td>{electric == null ? '—' : rupiah(electric)}</td>
            </tr>
          )}</tbody>
        </table>
        <p className="fare-note">— Informasi tarif tunai L-1 belum tersedia.</p>
        <Panel title="Cara bayar nontunai">
          <p>Gunakan kartu uang elektronik (e-money, BRIZZI, Flazz, TapCash), kartu langganan reguler, QRIS, GoPay, ShopeePay, LinkAja, atau AstraPay.</p>
          <p>Anda dapat membayar untuk beberapa penumpang sekaligus, kecuali jika menggunakan KKP.</p>
        </Panel>
        <Panel title="Kapan anak perlu tiket?">
          <p>Anak wajib memiliki tiket jika berusia <strong>{childTicket.age} tahun ke atas</strong> atau memiliki tinggi badan <strong>di atas {childTicket.height} cm</strong>. Salah satu syarat sudah cukup.</p>
        </Panel>
      </div>
      <a className="card-link" href="#kartu" onClick={() => { document.getElementById('kartu').open = true }}>
        <span className="fan">{cards.map(card => <CardImage card={card} key={card.id} decorative />)}</span>
        <span className="inline">Lihat kartu langganan <Icon name="down" size={18} /></span>
      </a>
    </div>
  </section>
}

function Subscriptions() {
  return <>
    <ul className="subscriptions">
      {cards.map(card => <li key={card.id}>
        <CardImage card={card} />
        <div>
          <h3>{card.name}</h3>
          <p>{card.holder}</p>
          <dl>
            <div><dt>Harga beli</dt><dd>{rupiah(card.price)}</dd></div>
            <div><dt>Saldo awal</dt><dd>{rupiah(card.balance)}</dd></div>
            <div><dt>Per perjalanan</dt><dd>{rupiah(card.fare)}</dd></div>
          </dl>
        </div>
      </li>)}
    </ul>
    <h3>Tempat pembelian</h3>
    <p>Anda dapat membeli kartu di Halte {salesStops.slice(0, -1).join(', ')}, dan {salesStops.at(-1)}.</p>
    <p>QRIS bisa digunakan untuk membayar tiket perjalanan, tetapi <strong>belum bisa untuk membeli kartu langganan</strong> jenis apa pun. Saldo tidak dapat dipindahkan antarjenis kartu.</p>
  </>
}

function TravelPass() {
  return <ol>
    <li>Pilih dan beli sendiri paket Jogja Travel Pass (JTP) untuk {passDurations.slice(0, -1).join(', ')}, atau {passDurations.at(-1)}.</li>
    <li>Tunjukkan JTP kepada petugas untuk dipindai. Anda juga bisa meminta pemindaian saat naik dari halte transit.</li>
    <li>Jika tiket tercetak, simpan tiket selama masa transit {transitMinutes} menit.</li>
    <li>Jika tiket tidak tercetak atau alat menampilkan pesan gagal selama masa transit, cek notifikasi di ponsel. Tunjukkan notifikasi <strong>transit berhasil</strong> kepada petugas untuk melanjutkan perjalanan. Jika status belum jelas, minta petugas memeriksa atau memindai ulang.</li>
  </ol>
}

function Rules() {
  return <>
    <h3>Diperbolehkan</h3>
    <ul>
      <li>Membawa barang pribadi dengan acuan ukuran {baggageSize}. Barang yang lebih besar dikenai tarif umum.</li>
      <li>Membawa kursi roda atau alat bantu jalan. Petugas akan mengarahkan Anda ke area bertanda khusus.</li>
      <li>Membawa sepeda lipat dengan tarif umum. Gunakan area bertanda disabilitas untuk sepeda hanya jika area tersebut kosong.</li>
    </ul>
    <h3>Dilarang</h3>
    <ul>
      <li>Membawa barang berbau menyengat dan berair.</li>
      <li>Makan dan minum di dalam bus.</li>
      <li>Membawa hewan peliharaan secara terbuka.</li>
      <li>Membawa senjata tajam.</li>
      <li>Melakukan tindakan asusila.</li>
    </ul>
  </>
}

export function Guide() {
  return <section id="panduan">
    <div className="wrap split">
      <div>
        <h2>Panduan penumpang</h2>
        <p>Transit reguler gratis hingga <strong>{transitMinutes} menit</strong> sejak pembayaran tiket pertama.</p>
      </div>
      <div className="panels">
        <Panel title="Cara transit" icon="transfer">
          <p>Anda bisa berganti bus Trans Jogja di halte atau titik pemberhentian bus dalam waktu {transitMinutes} menit sejak pembayaran tiket pertama. Transit reguler bebas biaya tambahan.</p>
          <p>Anda juga dapat berpindah antara bus diesel dan bus listrik. Untuk memastikan biaya perpindahan, tanyakan kepada petugas sebelum transit.</p>
        </Panel>
        <Panel title="Kartu langganan" icon="fare" id="kartu"><Subscriptions /></Panel>
        <Panel title="Jogja Travel Pass" icon="ticket"><TravelPass /></Panel>
        <Panel title="Ketentuan penumpang" icon="rules"><Rules /></Panel>
      </div>
    </div>
  </section>
}

function Contact({ link, children, className }) {
  const { icon, label, href } = link
  const brand = ['whatsapp', 'instagram', 'play', 'apple'].includes(icon)
  return <a href={href} className={className} target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
    {brand ? <BrandIcon name={icon} /> : <Icon name={icon} />}
    {children || label}
  </a>
}

export function Application() {
  return <section id="aplikasi">
    <div className="wrap download">
      <div>
        <h2>Aplikasi Trans Jogja</h2>
        <p>Cek rute dan estimasi kedatangan bus melalui aplikasi resmi Trans Jogja.</p>
        <div className="stores">
          {[links.play, links.apple].map(link =>
            <Contact key={link.icon} link={link}>
              <span><small>Unduh di</small> {link.label}</span>
            </Contact>
          )}
        </div>
      </div>
      <div className="app-scene" aria-hidden="true">
        <img src="/panorama.svg" loading="lazy" width="5400" height="600" alt="" />
        <img src="/coach.svg" loading="lazy" width="1200" height="440" alt="" />
      </div>
    </div>
  </section>
}

export function News() {
  return <section id="berita">
    <div className="wrap split">
      <h2>Berita</h2>
      <div>
        {news.length ? news.map(({ date, title, body }) =>
          <article key={date + title}>
            <time dateTime={date}>{new Date(date).toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' })}</time>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ) : <p>Belum ada berita atau pemberitahuan baru.</p>}
        <Contact className="inline" link={links.instagram}>Ikuti Trans Jogja di Instagram <Icon name="external" size={16} /></Contact>
      </div>
    </div>
  </section>
}

export function Help() {
  return <section id="bantuan">
    <div className="wrap split">
      <div>
        <h2>Bantuan</h2>
        <Contact className="lost" link={links.lost}>{links.lost.label}<Icon name="external" size={18} /></Contact>
        <Contact className="ask" link={links.whatsapp}>Tanyakan barang tertinggal via WhatsApp</Contact>
      </div>
      <div className="contacts">
        <h3>Pengaduan, kritik, dan saran</h3>
        <Contact link={links.whatsapp} />
        <Contact link={links.sms} />
        <Contact link={links.feedback} />
      </div>
    </div>
  </section>
}

export function Footer() {
  return <footer>
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <Brand />
          <h3>Layanan penumpang</h3>
          <Contact link={links.whatsapp} />
          <Contact link={links.sms} />
          <Contact link={links.feedback} />
          <Contact link={links.instagram} />
        </div>
        <div>
          <h3>Kerja sama</h3>
          <p>PT Anindya Mitra Internasional</p>
          {links.office.map(link => <Contact key={link.href} link={link} />)}
        </div>
        <div>
          <h3>Situs resmi</h3>
          <Contact link={links.website} />
          <Contact link={links.company} />
          <h3>Alamat kantor</h3>
          <p>{officeAddress}</p>
        </div>
      </div>
      <div className="credit">
        <p>PT Anindya Mitra Internasional · Unit Transportasi · © 2026</p>
        <a className="icon-btn" href="#beranda" aria-label="Kembali ke atas"><Icon name="up" /></a>
      </div>
    </div>
  </footer>
}
