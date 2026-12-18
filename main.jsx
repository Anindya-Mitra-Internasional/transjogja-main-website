import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { connections, stops } from './routes'
import { Journey } from './Journey'
import { Brand, Badge, Icon } from './Icons'
import { ServiceInfo } from './ServiceInfo'
import './style.css'
import './scene.css'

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

function Header() {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <div className="navbar" onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
      <Brand />
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Menu utama">
        <a href="#jalur">Jalur & halte</a>
        <a href="#info">Tarif & jam layanan</a>
        <a href="#aplikasi">Aplikasi</a>
        <a className="mobile-map" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">Peta jaringan ↗</a>
      </nav>
      <div className="actions">
        <ThemeSwitch />
        <a className="map-btn" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer"><Icon name="map" size={18} /> Peta jaringan</a>
        <button className="icon-btn menu-btn" aria-label="Menu navigasi" aria-expanded={open}
          aria-controls="navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
  </header>
}

const nearTugu = stops.get('p2-471')

function Scenery({ onArrival }) {
  return <div className="scene">
    <div className="hero">
      <div className="intro">
        <h1>Jogja, <span>lebih dekat.<svg viewBox="0 0 350 22" aria-hidden="true">
          <path fill="currentColor" d="M2 17C85-3 237-7 349 13Q350 16 342 16C243 9 130 9 6 22Z"/>
        </svg></span></h1>
        <p>Temukan halte, pilih jalur, dan jelajahi kota bersama Trans Jogja.</p>
        <a className="cta" href="#jalur">Jelajahi jalur <Icon name="down" size={19} /></a>
      </div>
      <img className="sky" src="/merapi.svg" alt="" fetchPriority="high" />
      <div className="city" aria-hidden="true" />
      <div className="bus">
        <img src="/coach.svg" alt="Ilustrasi perjalanan Trans Jogja melewati Prambanan, Malioboro dan Tugu Jogja" />
        <span /><span />
      </div>
      <div className="window" aria-hidden="true">
        <div className="rail"><span /><span /><span /></div>
      </div>
      <div className="arrival">
        <small className="eyebrow"><Icon name="pin" size={16} /> Sekitar Tugu Jogja</small>
        <h2>{nearTugu.name}</h2>
        <a href="#jalur" onClick={() => onArrival(nearTugu.name)}>
          {connections(nearTugu.id).map(route => <Badge key={route.id} route={route} />)}
          <span>Lihat jalur</span><Icon name="down" size={18} />
        </a>
      </div>
    </div>
  </div>
}

function App() {
  const [query, setQuery] = useState('')
  const [selection, select] = useState(null)
  return <div id="beranda">
    <Header />
    <main>
      <Scenery onArrival={name => { setQuery(name); select(null) }} />
      <Journey selection={selection} select={select} query={query} setQuery={setQuery} />
      <ServiceInfo />
    </main>
    <footer>
      <div className="wrap">
        <Brand />
        <p>Data jalur dan halte diadaptasi dari <a href="https://s.id/TransitMapYK" target="_blank" rel="noreferrer">Transport for Yogyakarta</a>, 1 November 2026 · CC BY-SA.</p>
        <a className="icon-btn" href="#beranda" aria-label="Kembali ke atas"><Icon name="up" /></a>
      </div>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
