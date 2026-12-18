import { network } from './network.js'
import { sequences } from './sequences.js'

// Legenda peta Transport for Yogyakarta, 1 November 2026.
// Nomor, asal, tujuan, estimasi selang waktu (menit), warna.
const services = [
  ['1A', 'Prambanan', 'Malioboro', 11, '#e93d46'],
  ['1B', 'Adisutjipto', 'Ngabean', 16, '#f4a2a6'],
  ['2A', 'Condongcatur', 'XT Square', 21, '#1a94da'],
  ['2B', 'Condongcatur', 'XT Square', 16, '#a0cfeb'],
  ['3A', 'Giwangan', 'Condongcatur', 12, '#e46c00'],
  ['3B', 'Giwangan', 'Condongcatur', 12, '#ffae66'],
  ['4A', 'Giwangan', 'Condongcatur', 30, '#67ac08'],
  ['4B', 'Giwangan', 'Condongcatur', 30, '#c1d5a5'],
  ['5A', 'Jombor', 'Janti', 25, '#723c9b'],
  ['5B', 'Jombor', 'Adisutjipto', 25, '#c3a0dd'],
  ['6', 'Gamping', 'Malioboro', 20, '#5c4238'],
  ['8', 'Jombor', 'Malioboro', 15, '#27458a'],
  ['9', 'Giwangan', 'Jombor', 20, '#40b7b6'],
  ['10', 'Gamping', 'Kusumanegara', 20, '#f8c530'],
  ['11', 'Giwangan', 'Cik Di Tiro', 25, '#c1d01b'],
  ['12', 'Condongcatur', 'Pakem', 17, '#a14d02'],
  ['13', 'Godean', 'Malioboro', 30, '#bd9e3e'],
  ['14', 'Adisutjipto', 'Pakem', 60, '#467800'],
  ['15', 'Palbapang', 'Malioboro', 10, '#99667b'],
  ['L1', 'Jombor', 'Malioboro', 45, '#b13583'],
]

export const stops = new Map(network.map(stop => [stop.id, stop]))
export const routes = services.map(([id, origin, destination, minutes, color]) => {
  const [loop] = sequences[id]
  const path = loop.stops.map(key => stops.get(key))
  return {
    id, origin, destination, minutes, color, path,
    direction: loop.direction,
    darkLabel: !['5A', '6', '8', '12', '14', '15', 'L1'].includes(id)
  }
})

// Gunakan ID titik, bukan nama halte. Dua sisi jalan bisa memiliki nama yang sama.
export function connections(stopId, currentId) {
  return routes.filter(route => route.id !== currentId &&
    route.path.some(stop => stop.id === stopId))
}

export function mapUrl({ lat, lon }) {
  return lat != null && lon != null
    ? 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lon
    : null
}
