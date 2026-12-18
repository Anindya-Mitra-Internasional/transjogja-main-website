import React, { useLayoutEffect, useRef } from 'react'
import { connections, stops } from './routes'
import { hours } from './service'
import { Badge, Icon } from './Icons'
import './cabin.css'

const nearTugu = stops.get('p2-471')
const tuguRoutes = connections(nearTugu.id)

function ease(from, to, value) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

function mix(from, to, t) {
  return from + (to - from) * t
}

// Jendela tengah coach.svg berada di x=541, y=75 dengan ukuran 173 × 137.
const windowX = (541 + 173 / 2) / 1200
const windowY = (75 + 137 / 2) / 440

function usePanorama(scene) {
  useLayoutEffect(() => {
    const section = scene.current
    const hero = section.querySelector('.hero')
    const frame = section.querySelector('.frame')
    const city = frame.querySelector('.city')
    const bus = frame.querySelector('.bus')
    const sky = frame.querySelector('.sky')
    const view = frame.querySelector('.street-view')
    const cabin = hero.querySelector('.cabin')
    const intro = hero.querySelector('.intro')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let request, start, span, width, offset, distance, middle
    let busTravel, focusX, focusY, windowZoom, streetZoom
    bus.style.transformOrigin = windowX * 100 + '% ' + windowY * 100 + '%'
    let previous

    function draw() {
      const progress = span ? Math.min(1, Math.max(0, (scrollY - start) / span)) : 0
      if (progress === previous) return
      previous = progress
      // Gunakan lintasan kamera yang sama saat maju dan mundur.
      const edge = Math.min(progress, 1 - progress)
      const zoom = ease(0.14, 0.37, edge)
      const inside = ease(0.28, 0.36, edge)
      const drive = progress * busTravel
      const x = mix(drive, focusX, zoom)
      bus.style.transform = `translate(${x}px, ${focusY * zoom}px) scale(${windowZoom ** zoom})`
      bus.style.opacity = 1 - inside
      bus.style.visibility = inside === 1 ? 'hidden' : 'visible'

      // Perlambat jalan di jendela supaya papan Malioboro terbaca saat melintas.
      const street = offset + progress * distance
      const atWindow = middle + (progress - 0.5) * width * 2 / streetZoom
      city.style.transform = `translateX(${-mix(street, atWindow, zoom)}px)`
      sky.style.transform = `translateX(${-progress * width * 0.055}px)`
      view.style.transform = `scale(${mix(1, streetZoom, zoom)})`
      cabin.hidden = !inside
      cabin.style.opacity = inside
      cabin.style.transform = `scale(${mix(1.22, 1, inside)})`
      intro.style.setProperty('--fade', ease(0.12, 0.23, progress))
      section.toggleAttribute('data-departed', progress > 0.21)
      section.toggleAttribute('data-arrived', progress > 0.8)
    }

    function measure() {
      // Ukuran layout tidak ikut berubah saat transformasi kamera aktif.
      const rect = frame.getBoundingClientRect()
      width = rect.width
      const height = hero.clientHeight
      const panoramaWidth = parseFloat(getComputedStyle(city).width)
      const scale = panoramaWidth / 5400
      offset = Math.max(0, 1320 * scale - width * 0.75)
      const end = Math.min(panoramaWidth - width, 4500 * scale - width * 0.46)
      distance = Math.max(0, end - offset)
      middle = 2690 * scale - width / 2
      streetZoom = Math.min(height * 0.84, width * 1.35) / rect.height
      busTravel = (width - bus.offsetWidth) * 0.58
      focusX = width / 2 - bus.offsetLeft - bus.offsetWidth * windowX
      focusY = -height / 2 + rect.height * 0.1 + bus.offsetHeight * (418.5 / 440 - windowY)
      windowZoom = Math.max(width / (bus.offsetWidth * 173 / 1200), height / (bus.offsetHeight * 137 / 440))
      const top = parseFloat(getComputedStyle(hero).top)
      // Atribut ukuran memesan tempat sejak awal, termasuk untuk tautan langsung.
      const failed = [city, bus].some(img => img.complete && !img.naturalWidth)
      const ready = !failed && motion.matches && distance > 0
      section.toggleAttribute('data-drive', ready && hero.offsetHeight + top <= innerHeight + 1)
      start = section.getBoundingClientRect().top + scrollY - top
      span = section.offsetHeight - hero.offsetHeight
      previous = undefined
      draw()
    }

    function scroll() {
      if (span && !request) {
        request = requestAnimationFrame(() => {
          request = null
          draw()
        })
      }
    }

    const observer = new ResizeObserver(measure)
    for (const el of [frame, city, bus, hero]) observer.observe(el)
    for (const img of [city, bus]) {
      img.addEventListener('load', measure)
      img.addEventListener('error', measure)
    }
    motion.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', scroll, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      for (const img of [city, bus]) {
        img.removeEventListener('load', measure)
        img.removeEventListener('error', measure)
      }
      motion.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', scroll)
      cancelAnimationFrame(request)
    }
  }, [scene])
}

function Cabin() {
  return <div className="cabin" aria-hidden="true" hidden>
    <div className="windshield" />
    <div className="poles" />
    <div className="rail">
      <span /><span /><span /><span />
    </div>
    <div className="seats" />
  </div>
}

export function Scenery({ onArrival }) {
  const scene = useRef(null)
  usePanorama(scene)
  return <section className="scene" id="beranda" ref={scene}>
    <div className="hero">
      <div className="intro">
        <small className="eyebrow">Penghubung Setiap Cerita</small>
        <h1>Naik <span>Trans Jogja<svg viewBox="0 0 350 22" aria-hidden="true">
          <path fill="currentColor" d="M2 17C85-3 237-7 349 13Q350 16 342 16C243 9 130 9 6 22Z"/>
        </svg></span></h1>
        <p><Icon name="clock" size={21} /> Setiap hari, {hours}</p>
        <div className="hero-actions">
          <a className="cta" href="#tarif">Lihat tarif <Icon name="down" size={18} /></a>
          <a className="cta secondary" href="#aplikasi"><Icon name="device" size={18} /> Cek rute di aplikasi</a>
        </div>
      </div>
      <div className="arrival">
        <small className="eyebrow"><Icon name="pin" size={16} /> Sekitar Tugu Jogja</small>
        <h2>{nearTugu.name}</h2>
        <a href="#jalur" onClick={() => onArrival(nearTugu.name)}>
          {tuguRoutes.map(route => <Badge key={route.id} route={route} />)}
          <span>Lihat jalur</span><Icon name="down" size={18} />
        </a>
      </div>
      <div className="frame">
        <div className="street-view">
          <img className="sky" src="/merapi.svg" alt="" width="1800" height="600" />
          <img className="city" src="/panorama.svg" width="5400" height="600" fetchPriority="high" alt="" />
        </div>
        <img className="bus" src="/coach.svg" width="1200" height="440" fetchPriority="high"
          alt="Bus Trans Jogja melintasi Candi Prambanan, Jalan Malioboro dan Tugu Jogja" />
      </div>
      <Cabin />
    </div>
  </section>
}
