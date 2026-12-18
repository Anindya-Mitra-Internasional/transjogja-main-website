import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Scenery } from './Scenery'
import { Journey } from './Journey'
import { Brand, Icon } from './Icons'
import { Fares, Guide, Application, Help, Footer, Trial } from './ServiceInfo'
import './style.css'
import './scene.css'
import './service.css'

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
  const trigger = useRef(null)

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      trigger.current.focus()
    }
  }

  return <header onKeyDown={closeOnEscape}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <div className="navbar" onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
      <Brand />
      <div className="actions">
        <ThemeSwitch />
        <a className="map-btn" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">
          <Icon name="map" size={18} /> Peta jaringan
        </a>
        <button ref={trigger} className="icon-btn menu-btn" aria-label="Menu navigasi" aria-expanded={open}
          aria-controls="navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Menu utama">
        <a href="#tarif">Tarif</a>
        <a href="#panduan">Panduan</a>
        <a href="#aplikasi">Aplikasi</a>
        <a href="#jalur">Jalur & halte</a>
        <a href="#bantuan">Bantuan</a>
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

  // Pada kunjungan lewat tautan langsung, target baru ada setelah React dirender.
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    if (target instanceof HTMLDetailsElement) target.open = true
    target.scrollIntoView()
  }, [])

  return <>
    <Header />
    <main>
      <Scenery onArrival={name => { setQuery(name); select(null) }} />
      <Fares />
      <Guide />
      <Application />
      <Journey selection={selection} select={select} query={query} setQuery={setQuery}>
        <Trial />
      </Journey>
      <Help />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')).render(<App />)
