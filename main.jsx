import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Scenery } from './Scenery'
import { Journey } from './Journey'
import { Brand, Icon } from './Icons'
import { Fares, Guide, Application, News, Help, Footer, Trial } from './ServiceInfo'
import './style.css'
import './scene.css'
import './service.css'
import './dropdown.css'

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
  ['tarif', 'Tarif'], ['panduan', 'Panduan'], ['aplikasi', 'Aplikasi'],
  ['jalur', 'Jalur & halte'], ['berita', 'Berita'],
  ['kerja-sama', 'Kerja Sama'], ['career', 'Career'], ['bantuan', 'Bantuan'],
]

function Header() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const sections = tabs.map(([id]) => document.getElementById(id))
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

  const [open, setOpen] = useState(false)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!event.target.closest('.menu-btn, #navigation')) setOpen(false)
    }
    document.addEventListener('click', dismiss)
    return () => document.removeEventListener('click', dismiss)
  }, [open])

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
        {tabs.map(([id, label]) =>
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        )}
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
      <Fares />
      <Guide />
      <Application />
      <Journey selection={selection} select={select} query={query} setQuery={setQuery}>
        <Trial />
      </Journey>
      <News />
      <section id="kerja-sama">
        <div className="wrap split">
          <h2>Kerja Sama</h2>
          <p>Informasi kerja sama branding Trans Jogja akan tersedia di sini.</p>
        </div>
      </section>
      <section id="career">
        <div className="wrap split">
          <h2>Career</h2>
          <p>Belum ada informasi lowongan kerja.</p>
        </div>
      </section>
      <Help />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')).render(<App />)
