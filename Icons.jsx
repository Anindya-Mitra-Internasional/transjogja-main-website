import React from 'react'

const paths = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  expand: 'm6 9 6 6 6-6',
  external: 'M5 19 19 5H7m12 0v12',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  map: 'm2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3Zm7-3v17m6 3V5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-6v6l4 2',
  fare: 'M2 5h20v14H2ZM2 10h20M6 15h4',
  transfer: 'M3 7h17l-4-4M21 17H4l4 4',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  close: 'M6 6l12 12M6 18 18 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  bus: 'M5 18V6q0-3 3-3h8q3 0 3 3v12H5Zm0-7h14M7 18v3m10-3v3M8 15h1m6 0h1',
}

export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
}

export function Brand() {
  return <a className="brand" href="#beranda" aria-label="Trans Jogja, beranda">
    <svg viewBox="4168 13964 12650 2655" aria-hidden="true"><use href="/logo.svg#brand" /></svg>
  </a>
}

export function Badge({ route }) {
  return <b className="badge" style={{ background: route.color, color: route.darkLabel ? '#101915' : '#fff' }}>
    {route.id}
  </b>
}
