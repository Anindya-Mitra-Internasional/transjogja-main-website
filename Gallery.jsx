import React, { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'
import './gallery.css'

const fallbackGallery = [
  { src: '/galeri/01.webp', alt: 'Bus listrik ungu Trans Jogja melintas di jalan rindang' },
  { src: '/galeri/02.webp', alt: 'Deretan bus di peron terminal pada malam hari' },
  { src: '/galeri/03.webp', alt: 'Bus biru berhenti di tepi peron terminal' },
  { src: '/galeri/04.webp', alt: 'Pegangan tangan kuning di dalam bus Trans Jogja' },
  { src: '/galeri/05.webp', alt: 'Halte berkaca di bawah pepohonan' },
  { src: '/galeri/06.webp', alt: 'Bus kuning dan hijau di pelataran terminal' },
  { src: '/galeri/07.webp', alt: 'Bus listrik ungu dengan pintu depan terbuka' },
]

export function Gallery({ slides = fallbackGallery }) {
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const start = useRef(null)
  const count = slides.length

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (hover || paused || reduced || count < 2) return
    const timer = setInterval(() => setIndex(i => (i + 1) % count), 8000)
    return () => clearInterval(timer)
  }, [hover, paused, reduced, count])

  if (!count) return null
  const active = index % count
  function move(step) {
    setPaused(true)
    setIndex((active + step + count) % count)
  }

  return <section id="galeri" aria-label="Galeri Trans Jogja" aria-roledescription="karusel"
    onPointerEnter={event => setHover(event.pointerType === 'mouse')}
    onPointerLeave={() => setHover(false)}
    onFocus={event => { if (event.target.classList.contains('gallery-dot') && event.target.matches(':focus-visible')) setPaused(true) }}>
    <div className="gallery-track" onPointerDown={event => {
      if (!event.isPrimary) return
      setPaused(true)
      start.current = event.clientX
      event.currentTarget.setPointerCapture(event.pointerId)
    }} onPointerCancel={() => { start.current = null }} onPointerUp={event => {
      if (!event.isPrimary || start.current === null) return
      const dx = event.clientX - start.current
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
      start.current = null
    }}>
      {slides.map(({ src, alt }, i) => {
        const offset = (i - active + count) % count
        const position = offset > count / 2 ? offset - count : offset
        return <img key={src} src={src} alt={alt} aria-hidden={i !== active}
          style={{ '--position': position, visibility: Math.abs(position) > 1 ? 'hidden' : 'visible' }}
          loading="lazy" draggable={false} />
      })}
    </div>
    {count > 1 && <div className="gallery-controls">
      <button className="icon-btn" aria-label="Foto sebelumnya" onClick={() => move(-1)}><Icon name="arrow" /></button>
      {slides.map(({ src }, i) => <button className="gallery-dot" key={src}
        aria-label={'Foto ' + (i + 1) + ' dari ' + count} aria-current={active === i ? 'true' : undefined}
        onClick={() => { setPaused(true); setIndex(i) }} />)}
      <button className="icon-btn" aria-label="Foto berikutnya" onClick={() => move(1)}><Icon name="arrow" /></button>
      {!reduced && <button className="icon-btn" aria-label={paused ? 'Putar otomatis' : 'Jeda otomatis'}
        onClick={() => setPaused(!paused)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M3 1L15 8 3 15Z' : 'M3 2h4v12H3zM9 2h4v12H9z'} />
        </svg>
      </button>}
    </div>}
  </section>
}
