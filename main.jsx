import { Commercial } from './Commercial'
import { Career } from './Career'
import { Gallery } from './Gallery'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Scenery } from './Scenery'
import { Journey } from './Journey'
import { Brand, Icon } from './Icons'
import { Services, Application, News, Help, Footer, Trial, Panel } from './ServiceInfo'
import './style.css'
import './scene.css'
import './service.css'
import './dropdown.css'
import { startTracking } from './cms'
startTracking()

function ThemeSwitch() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    function sync(event) {
      try {
        if (localStorage.getItem('transjogja-theme')) return
      } catch {}
      const preferred = event.matches ? 'dark' : 'light'
      setTheme(preferred)
      document.documentElement.dataset.theme = preferred
    }
    system.addEventListener('change', sync)
    return () => system.removeEventListener('change', sync)
  }, [])

  const dark = theme === 'dark'
  function toggle() {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('transjogja-theme', next) } catch {}
  }

  const label = dark ? 'Gunakan mode terang' : 'Gunakan mode gelap'
  return <button className="icon-btn" aria-label={label} title={label} onClick={toggle}>
    <Icon name={dark ? 'sun' : 'moon'} />
  </button>
}

const tabs = [
  ['beranda', 'Beranda'], ['layanan', 'Layanan'], ['jalur', 'Rute'],
  ['berita', 'Berita'], ['komersial', 'Komersial'], ['career', 'Career'],
]
const profile = [
  ['profil', 'Profil Perusahaan'], ['sejarah', 'Sejarah'], ['visi', 'Visi Misi'],
]
const aboutLinks = [...profile, ['bantuan', 'Bantuan'], ['aplikasi', 'Aplikasi Trans Jogja']]

function Header() {
  const [active, setActive] = useState('beranda')
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutActive = active === 'tentang' || aboutLinks.some(([id]) => id === active)
  const trigger = useRef(null)
  const aboutTrigger = useRef(null)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'))
    const header = document.querySelector('header')
    function update() {
      const line = header.offsetHeight + Math.min(120, innerHeight * 0.15)
      const current = sections.findLast(section => section.getBoundingClientRect().top <= line)
      // Bagian terakhir bisa terlalu pendek untuk mencapai bagian atas layar.
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1
      if (bottom) {
        const target = sections.find(section => '#' + section.id === location.hash)
        setActive(target && target.getBoundingClientRect().top >= header.offsetHeight - 1
          ? target.id : sections.at(-1).id)
      } else {
        setActive(current?.id ?? null)
      }
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.querySelector('main'))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  function closeMenus() {
    setAboutOpen(false)
    setOpen(false)
  }

  function link([id, label]) {
    return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
      onClick={() => {
        const target = document.getElementById(id)
        if (target instanceof HTMLDetailsElement) target.open = true
      }}>{label}</a>
  }

  useEffect(() => {
    if (!open && !aboutOpen) return
    function dismiss(event) {
      if (!event.target.closest('.menu-btn, #navigation')) closeMenus()
      else if (!event.target.closest('.nav-group')) setAboutOpen(false)
    }
    document.addEventListener('click', dismiss)
    return () => document.removeEventListener('click', dismiss)
  }, [open, aboutOpen])

  function closeOnEscape(event) {
    if (event.key !== 'Escape') return
    if (aboutOpen) {
      aboutTrigger.current.focus()
      setAboutOpen(false)
    } else if (open) {
      setOpen(false)
      trigger.current.focus()
    }
  }

  return <header onKeyDown={closeOnEscape}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenus() }}>
    <div className="navbar" onClick={event => { if (event.target.closest('a')) closeMenus() }}>
      <Brand />
      <div className="actions">
        <ThemeSwitch />
        <a className="map-btn" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">
          <Icon name="map" size={18} /> Peta jaringan
        </a>
        <button ref={trigger} className="icon-btn menu-btn" aria-label="Menu navigasi" aria-expanded={open}
          aria-controls="navigation" onClick={() => open ? closeMenus() : setOpen(true)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Menu utama">
        {tabs.map(link)}
        <div className="nav-group"
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setAboutOpen(false) }}>
          <button ref={aboutTrigger} aria-expanded={aboutOpen} aria-controls="links-tentang"
            aria-current={aboutActive ? 'location' : undefined} onClick={() => setAboutOpen(!aboutOpen)}>
            Tentang <Icon name="expand" size={15} />
          </button>
          <div id="links-tentang" className="submenu" inert={!aboutOpen}>
            <div>{aboutLinks.map(link)}</div>
          </div>
        </div>
        <a className="mobile-map" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">
          <Icon name="map" size={18} /> Peta jaringan
        </a>
      </nav>
    </div>
  </header>
}

function App() {
  const [query, setQuery] = useState('')
  const [selection, select] = useState(null)

  useEffect(() => {
    function dismissPanels(event) {
      // Biarkan tautan tujuan dan kontrol lain bekerja tanpa menggeser konten.
      if (event.target.closest('details, a, button, input, label, nav')) return
      document.querySelectorAll('main details[open]').forEach(panel => { panel.open = false })
    }
    document.addEventListener('click', dismissPanels)
    return () => document.removeEventListener('click', dismissPanels)
  }, [])

  function closePanelOnEscape(event) {
    if (event.key !== 'Escape') return
    const panel = event.target.closest('details[open]')
    if (panel) {
      panel.open = false
      panel.querySelector('summary').focus()
    }
  }

  // Pada kunjungan lewat tautan langsung, target baru ada setelah React dirender.
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    if (target instanceof HTMLDetailsElement) target.open = true
    target.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <>
    <Header />
    <main onKeyDown={closePanelOnEscape}>
      <Scenery onArrival={name => { setQuery(name); select(null) }} />
      <Services />
      <Journey selection={selection} select={select} query={query} setQuery={setQuery}>
        <Trial />
      </Journey>
      <Gallery />
      <News />
      <Commercial />
      <Career />
      <section id="tentang">
        <div className="wrap split">
          <h2>Tentang Trans Jogja</h2>
          <div className="panels">
            {profile.map(([id, label]) =>
              <Panel key={id} id={id} title={label}>
                {id === 'profil' && <>
                  <img className="about-photo" loading="lazy" src="/media/bus.webp" alt="Armada kuning Trans Jogja" />
                  <p>PT Anindya Mitra Internasional (Perseroda) adalah badan usaha milik Daerah Istimewa Yogyakarta. Melalui Unit Transportasi, PT AMI mengelola layanan Trans Jogja.</p>
                  <p>Petugas memantau posisi bus dan mencatat waktu kedatangan di halte untuk menjaga keteraturan perjalanan.</p>
                </>}
                {id === 'sejarah' && <>
                  <p><strong>2012</strong> · PT AMI menerima hibah 20 bus dari Pemerintah Daerah DIY.</p>
                  <p><strong>2019</strong> · PT AMI mulai mengelola halte Trans Jogja.</p>
                  <p><strong>2020–2022</strong> · Jumlah bus dan jam layanan menyesuaikan kondisi pandemi.</p>
                  <p><strong>2023</strong> · Pengembangan trayek menjangkau Godean, Pakem, dan Palbapang.</p>
                  <p><strong>2024</strong> · Trans Jogja meluncurkan jalur 1C.</p>
                  <p><strong>2025</strong> · Jalur 1C dihapus, kembali mengoperasikan 1A, 2A, dan 12.</p>
                  <p><strong>2026</strong> · Uji coba bus listrik 2 unit trayek Jombor–Malioboro.</p>
                </>}
                {id === 'visi' && <>
                  <img className="about-photo" loading="lazy" src="/media/peta.webp" alt="Penumpang membaca peta jaringan Trans Jogja" />
                  <p>Trans Jogja mengupayakan angkutan penumpang bersubsidi yang andal dan terjangkau.</p>
                  <p>Prioritas layanan meliputi keselamatan dan kenyamanan, akses ke pusat pendidikan, wisata, ekonomi dan budaya, serta pelayanan yang mendorong warga naik angkutan umum.</p>
                  <p>Dalam jangka panjang, Trans Jogja mendukung transportasi yang terintegrasi dan berkelanjutan untuk membantu mengurangi kemacetan kota.</p>
                </>}
              </Panel>
            )}
          </div>
        </div>
      </section>
      <Help />
      <Application />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')).render(<App />)
