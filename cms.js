import { useEffect, useState } from 'react'

// CMS FIMO: snapshot terbit + statistik agregat. Gagal = konten bawaan tetap tampil.
const API = import.meta.env.VITE_CMS_API_URL || 'https://staging-fimo.garulangit.my.id/api/public/cms'
let snapshotPromise = null
export function loadSnapshot() {
  snapshotPromise ??= fetch(API + '/snapshot')
    .then(r => (r.ok ? r.json() : null)).then(snap => (snap && Array.isArray(snap.data) && snap.data.every(x => x && typeof x.kind === 'string' && x.body && typeof x.body === 'object') ? snap : null))
    .catch(() => null)
  return snapshotPromise
}
// Ambil item snapshot per kind; fallback ke data bawaan bila belum terbit/gagal.
export function useCmsItems(kind, fallback, map) {
  const [items, setItems] = useState(fallback)
  useEffect(() => {
    let alive = true
    loadSnapshot().then(snap => {
      if (!alive || !snap?.data) return
      const rows = snap.data.filter(x => x.kind === kind)
        .sort((a, b) => a.position - b.position).map(map)
      if (rows.length) setItems(rows)
    })
    return () => { alive = false }
  }, [])
  return items
}
export function track(event, feature) {
  try {
    fetch(API + '/events', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, feature }), keepalive: true,
    }).catch(() => {})
  } catch { /* statistik tidak boleh mengganggu pengunjung */ }
}
const featureOf = hash => ({
  '#jalur': 'routes', '#tarif': 'fares', '#kartu': 'cards', '#berita': 'news',
  '#aplikasi': 'app', '#bantuan': 'help', '#komersial': 'commercial',
}[hash] || 'home')
export function startTracking() {
  track('visit', featureOf(location.hash))
  addEventListener('hashchange', () => track('feature_click', featureOf(location.hash)))
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    if (a.href.includes('peta-jaringan')) track('feature_click', 'map')
    else if (/play\.google|apps\.apple/.test(a.href)) track('feature_click', 'app')
  })
  let searchTimer
  document.addEventListener('input', e => {
    if (!e.target.matches?.('input[type="search"], input[placeholder*="halte" i], input[placeholder*="jalur" i]')) return
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => { if (e.target.value.trim().length >= 2) track('route_search', 'routes') }, 1200)
  }, true)
}
