// Tekstur Bumi buatan (prosedural): benua, laut, es kutub, dan awan.
// Dipakai kalau file /media/earth.jpg tidak ada.

function hash(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

const fade = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi)
  const l = (a, b, c) => hash(xi + a, yi + b, zi + c)
  return lerp(
    lerp(lerp(l(0, 0, 0), l(1, 0, 0), xf), lerp(l(0, 1, 0), l(1, 1, 0), xf), yf),
    lerp(lerp(l(0, 0, 1), l(1, 0, 1), xf), lerp(l(0, 1, 1), l(1, 1, 1), xf), yf),
    zf
  )
}

function fbm(x, y, z, oct) {
  let sum = 0, amp = 0.5, norm = 0
  for (let i = 0; i < oct; i++) {
    sum += amp * noise3(x, y, z)
    norm += amp
    x *= 2.03; y *= 2.03; z *= 2.03
    amp *= 0.5
  }
  return sum / norm
}

const smoothstep = (a, b, x) => fade(Math.min(1, Math.max(0, (x - a) / (b - a))))
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]

export function earthPixels(w = 512, h = 256) {
  const data = new Uint8ClampedArray(w * h * 4)
  const SEA = 0.56

  for (let j = 0; j < h; j++) {
    const lat = (0.5 - (j + 0.5) / h) * Math.PI
    const cy = Math.sin(lat), cr = Math.cos(lat)
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * Math.PI * 2
      const x = cr * Math.cos(lon), y = cy, z = cr * Math.sin(lon)
      const absLat = Math.abs(y)

      // bentuk benua
      const n = fbm(x * 1.7 + 3.1, y * 1.7 + 1.3, z * 1.7 + 7.7, 5)
      let col
      if (n > SEA) {
        const e = Math.min(1, (n - SEA) / 0.22)                     // ketinggian
        const dry = fbm(x * 3.3 + 11, y * 3.3 + 4, z * 3.3 + 5, 3)  // kering/lembap
        const desert = smoothstep(0.5, 0.68, dry) * (1 - absLat * 0.9)
        col = mix([52, 108, 48], [184, 156, 100], desert)
        col = mix(col, [122, 112, 98], smoothstep(0.45, 0.9, e))    // pegunungan
        col = mix(col, [150, 160, 140], smoothstep(0.72, 0.9, absLat)) // tundra
        const sh = 0.82 + e * 0.3
        col = [col[0] * sh, col[1] * sh, col[2] * sh]
      } else {
        const d = Math.min(1, (SEA - n) / 0.3)                      // kedalaman
        col = mix([58, 150, 205], [14, 62, 135], smoothstep(0.1, 1, d))
      }

      // es kutub
      const ice = smoothstep(0.935, 0.975, absLat + (fbm(x * 6, y * 6, z * 6, 3) - 0.5) * 0.05)
      col = mix(col, [236, 242, 247], ice)

      // awan
      const c = fbm(x * 3.4 + 20, y * 6.2 + 9, z * 3.4 + 3, 5)
      const cloud = smoothstep(0.6, 0.8, c) * 0.78
      col = mix(col, [255, 255, 255], cloud)

      const k = (j * w + i) * 4
      data[k] = col[0]; data[k + 1] = col[1]; data[k + 2] = col[2]; data[k + 3] = 255
    }
  }
  return data
}

export function makeEarthCanvas(w = 512, h = 256) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  c.getContext('2d').putImageData(new ImageData(earthPixels(w, h), w, h), 0, 0)
  return c
}