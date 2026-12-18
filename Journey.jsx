import React, { useEffect, useRef, useState } from 'react'
import { routes, connections, mapUrl, stops } from './routes'
import { Badge, Icon } from './Icons'

function StopLink({ stop }) {
  const href = mapUrl(stop)
  if (!href) return <span>{stop.name}</span>
  return <a className="stop-link" href={href} target="_blank" rel="noreferrer"
    aria-label={'Buka ' + stop.name + ' di Google Maps'}>
    {stop.name} <Icon name="external" size={14} />
  </a>
}

function RouteDetail({ selection, select, onClose }) {
  const { route, stopId, from } = selection
  const focusIndex = route.path.findIndex(stop => stop.id === stopId)
  const article = useRef(null)
  const target = useRef(null)

  useEffect(() => {
    const el = target.current || article.current
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: target.current ? 'center' : 'start' })
  }, [selection])

  return <article id="detail" ref={article} tabIndex={-1} style={{ '--route': route.color }}>
    <div className="detail-heading">
      <Badge route={route} />
      <div>
        <h3>{route.origin} – {route.destination}</h3>
        <p>Setiap ±{route.minutes} menit</p>
      </div>
      <button className="icon-btn" onClick={onClose} aria-label="Tutup detail jalur"><Icon name="close" /></button>
    </div>
    <div className="detail-grid">
      <aside>
        <h4>Urutan perjalanan</h4>
        <strong>{route.direction}</strong>
        <p>Pilih nama halte untuk membuka lokasi di Maps. Pilih nomor jalur lain untuk berpindah di titik yang sama.</p>
        <p>Beberapa halte dilewati lebih dari sekali. Cek arah bus sebelum naik.</p>
        <a className="inline" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">Cek peta jaringan <Icon name="external" size={16} /></a>
      </aside>
      <ol className="timeline">
        {route.path.map((stop, index) => {
          const active = index === focusIndex
          const other = connections(stop.id, route.id)
          return <li key={stop.id + '-' + index} className={stop.transfer ? 'interchange' : ''}
            ref={active ? target : null} id={active ? 'transfer' : undefined} tabIndex={-1}>
            <div>
              {active && <small>{from ? 'Pindah dari jalur ' + from : 'Halte pilihan'}</small>}
              <StopLink stop={stop} />
              {index === 0 && <em>Awal putaran</em>}
              {index === route.path.length - 1 && <em>Akhir putaran</em>}
              {index > 0 && index < route.path.length - 1 && stop.transfer && <em>Halte transit</em>}
            </div>
            {other.length > 0 && <div className="options">{other.map(next =>
              <button key={next.id} aria-label={'Pindah ke ' + next.id + ' di ' + stop.name}
                onClick={() => select({ route: next, stopId: stop.id, from: route.id })}>
                <Badge route={next} />
              </button>
            )}</div>}
          </li>
        })}
      </ol>
    </div>
    <button className="inline" onClick={onClose}><Icon name="up" size={17} /> Kembali ke daftar</button>
  </article>
}

function RouteCard({ route, onClick, active, match }) {
  return <button className="route-card" aria-pressed={active} onClick={onClick} style={{ '--route': route.color }}>
    <Badge route={route} />
    <span>
      <strong>{route.origin} – {route.destination}</strong>
      <em>{match ? 'Via ' + match.name : 'Setiap ±' + route.minutes + ' menit'}</em>
    </span>
    <Icon name="down" size={18} />
  </button>
}

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export function Journey({ selection, select, query, setQuery, children }) {
  const [expanded, setExpanded] = useState(false)
  const input = useRef(null)
  const term = normalize(query)
  const matchingStops = term ? [...stops.values()].filter(stop => normalize(stop.name).includes(term)) : []
  const matches = routes.filter(route => !term || normalize(route.id).startsWith(term) ||
    normalize(route.origin + route.destination).includes(term) ||
    route.path.some(stop => matchingStops.includes(stop)))
  const visible = expanded || term ? matches : matches.slice(0, 6)

  function search(value) {
    setQuery(value)
    setExpanded(false)
    select(null)
  }

  function closeDetail() {
    select(null)
    input.current.focus({ preventScroll: true })
    document.getElementById('jalur').scrollIntoView()
  }

  return <section id="jalur" className="wrap">
    <div className="finder">
      <div>
        <small className="eyebrow"><Icon name="bus" size={18} /> Jalur & halte</small>
        <h2>Mau ke mana?</h2>
      </div>
      <label className="search">
        <Icon name="search" size={22} />
        <input id="cari" ref={input} type="search" aria-label="Cari jalur atau halte"
          placeholder="Cari nomor jalur atau nama halte" value={query}
          onChange={event => search(event.target.value)} />
      </label>
    </div>
    <p className="result" role="status">
      {term ? (matches.length ? matches.length + ' jalur ditemukan' : 'Jalur tidak ditemukan. Coba nama halte atau nomor lain.') :
        routes.length + ' jalur · ' + stops.size + ' titik pemberhentian'}
    </p>
    <div className="cards">{visible.map(route => {
      const match = route.path.find(stop => matchingStops.includes(stop))
      return <RouteCard key={route.id} route={route} active={selection?.route === route}
        match={match} onClick={() => select({ route, stopId: match?.id })} />
    })}</div>
    {!term && <button className="more" aria-expanded={expanded} onClick={() => {
      setExpanded(!expanded)
      if (expanded) document.getElementById('jalur').scrollIntoView()
    }}>
      {expanded ? 'Tampilkan lebih sedikit' : 'Lihat semua ' + routes.length + ' jalur'} <Icon name="expand" size={17} />
    </button>}
    <p className="source">Simulasi jalur diadaptasi dari <a href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">peta jaringan</a> karya <a href="https://s.id/TransitMapYK" target="_blank" rel="noreferrer">Transport for Yogyakarta</a> edisi 1 November 2026 (CC BY-SA). Urutan halte belum dikonfirmasi operator.</p>
    {selection && <RouteDetail selection={selection} select={select} onClose={closeDetail} />}
    {children}
  </section>
}
