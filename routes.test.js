import test from 'node:test'
import assert from 'node:assert/strict'
import { routes, stops, connections, mapUrl } from './routes.js'

test('Seluruh jalur pada peta 1 November 2026 membentuk putaran', () => {
  assert.equal(routes.length, 20)
  const used = new Set()
  for (const route of routes) {
    assert.ok(route.path.length > 1)
    assert.equal(route.path[0], route.path.at(-1))
    for (const stop of route.path) used.add(stop.id)
  }
  assert.deepEqual(used, new Set(stops.keys()))
  assert.equal(used.size, 519)
  assert.equal([...stops.values()].filter(mapUrl).length, 517)
})

test('Transit 1A di Malioboro 1 mencakup jalur 8', () => {
  const options = connections('p2-473', '1A')
  assert.equal(options.length, 8)
  assert.ok(options.some(route => route.id === '8'))
  assert.ok(options.every(route => route.id !== '1A'))
})
