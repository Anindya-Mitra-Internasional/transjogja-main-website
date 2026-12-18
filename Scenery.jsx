import React, { useLayoutEffect, useRef } from 'react'
import { connections, stops } from './routes'
import { hours } from './service'
import { Badge, Icon } from './Icons'

const nearTugu = stops.get('p2-471')
const tuguRoutes = connections(nearTugu.id)

function usePanorama(scene) {
  useLayoutEffect(() => {
    const section = scene.current
    const hero = section.querySelector('.hero')
    const frame = section.querySelector('.frame')
    const city = frame.querySelector('.city')
    const bus = frame.querySelector('.bus')
    const sky = frame.querySelector('.sky')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let request, start, span, offset, distance, busTravel, skyTravel
    let previous

    function draw() {
      const progress = span ? Math.min(1, Math.max(0, (scrollY - start) / span)) : 0
      if (progress === previous) return
      previous = progress
      city.style.transform = 'translateX(' + (-offset - progress * distance) + 'px)'
      bus.style.transform = 'translateX(' + (progress * busTravel) + 'px)'
      sky.style.transform = 'translateX(' + (-progress * skyTravel) + 'px)'
      section.toggleAttribute('data-arrived', progress > 0.86)
    }

    function measure() {
      const width = frame.getBoundingClientRect().width
      const panorama = city.getBoundingClientRect()
      const scale = panorama.width / 5400
      // Di layar sempit, pangkas tepi kosong lintasan agar Prambanan dan Tugu
      // tetap masuk bingkai pada awal dan akhir perjalanan.
      offset = Math.max(0, 1320 * scale - width * 0.75)
      const end = Math.min(panorama.width - width, 4500 * scale - width * 0.46)
      distance = Math.max(0, end - offset)
      busTravel = (width - bus.getBoundingClientRect().width) * 0.58
      skyTravel = width * 0.055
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

export function Scenery({ onArrival }) {
  const scene = useRef(null)
  usePanorama(scene)
  return <section className="scene" id="beranda" ref={scene}>
    <div className="hero">
      <div className="intro">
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
        <img className="sky" src="/merapi.svg" alt="" width="1800" height="600" />
        <img className="city" src="/panorama.svg" width="5400" height="600" fetchPriority="high" alt="" />
        <img className="bus" src="/coach.svg" width="1200" height="440" fetchPriority="high"
          alt="Bus Trans Jogja melintasi Candi Prambanan, Jalan Malioboro dan Tugu Jogja" />
      </div>
    </div>
  </section>
}
