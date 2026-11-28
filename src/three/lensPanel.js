// Menggambar panel "what earth sees" (kanvas 2D yang dipakai sebagai tekstur di adegan 3D).
// Sumber (galaksi latar) selalu di tengah panel, lensa melintas dari kiri ke kanan.
// Posisi dan bentuk bayangan dihitung dari persamaan lensa titik:
//   posisi bayangan (satuan radius Einstein):  theta = (beta ± sqrt(beta^2 + 4)) / 2
import { RHO } from './lensPhysics'

const R = 66   // radius Einstein dalam piksel
const TAU = Math.PI * 2

// bintang latar yang tetap (acak berbenih, supaya tidak berubah tiap render)
export function makeStars(n = 46) {
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  return Array.from({ length: n }, () => ({ x: rnd(), y: rnd(), r: 1 + rnd() * 1.4, a: 0.25 + rnd() * 0.6 }))
}

// satu bayangan berbentuk busur di sekeliling lensa, ujungnya memudar halus
function arc(ctx, cx, cy, rad, phi, delta, width, alpha, [r, g, b]) {
  if (width < 0.6 || alpha < 0.01) return
  const col = (a) => `rgba(${r},${g},${b},${a})`

  if (delta >= Math.PI - 0.03) {                 // cincin Einstein penuh
    ctx.strokeStyle = col(alpha)
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.arc(cx, cy, rad, 0, TAU)
    ctx.stroke()
    return
  }

  const sweep = 2 * delta
  const f = sweep / TAU
  const taper = Math.min(0.6 * Math.min(1, (Math.PI - delta) / 0.5) + 0.02, delta * 0.9)
  const tp = Math.min(0.5, taper / sweep) * f
  const gr = ctx.createConicGradient(phi - delta, cx, cy)
  gr.addColorStop(0, col(0))
  gr.addColorStop(tp, col(alpha))
  gr.addColorStop(f - tp, col(alpha))
  gr.addColorStop(f, col(0))
  gr.addColorStop(1, col(0))
  ctx.strokeStyle = gr
  ctx.beginPath()
  ctx.arc(cx, cy, rad, phi - delta, phi + delta)
  ctx.stroke()
}

export function drawSky(ctx, W, H, ub, alpha, stars) {
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = '#05050a'
  ctx.fillRect(0, 0, W, H)

  ctx.fillStyle = '#c9d2ff'
  for (const s of stars) {
    ctx.globalAlpha = s.a
    ctx.fillRect(s.x * W, s.y * H, s.r, s.r)
  }
  ctx.globalAlpha = 1

  const cx = W / 2
  const cy = H / 2
  const lx = cx + ub * R                          // lensa bergerak, sumber diam di tengah
  const u = Math.max(Math.abs(ub), 1e-3)
  const bh = -ub                                  // posisi sumber relatif terhadap lensa
  const r2 = Math.sqrt(bh * bh + 4)

  // lebar busur: makin dekat lensa, makin memanjang sampai menjadi cincin penuh
  const delta = Math.min(Math.PI, (RHO / u) * (1 + 2 * Math.exp(-((u / 0.35) ** 2))))

  const images = [
    { th: (bh + r2) / 2, k: 0.5 * (1 + bh / r2) },   // bayangan utama (di sisi sumber)
    { th: (bh - r2) / 2, k: 0.5 * (1 - bh / r2) },   // bayangan kedua (di seberang lensa)
  ]

  for (const im of images) {
    const rad = Math.abs(im.th) * R
    const phi = im.th > 0 ? 0 : Math.PI
    const width = 2 * RHO * R * im.k                  // ketebalan radial
    // beberapa lapis tipis → tepi lembut
    arc(ctx, lx, cy, rad, phi, delta, width * 1.9, 0.16, [150, 185, 255])
    arc(ctx, lx, cy, rad, phi, delta, width * 1.3, 0.3, [175, 205, 255])
    arc(ctx, lx, cy, rad, phi, delta, width * 0.8, 0.6, [195, 218, 255])
    arc(ctx, lx, cy, rad, phi, delta, width * 0.4, 0.9, [235, 244, 255])

    // inti galaksi yang terang (hanya kalau bayangannya masih kompak)
    const core = Math.max(0, 1.15 - delta) * Math.min(1, im.k * 2)
    if (core > 0.02) {
      const x = lx + im.th * R
      const rr = Math.max(4, width * 0.45)
      const g = ctx.createRadialGradient(x, cy, 0, x, cy, rr)
      g.addColorStop(0, `rgba(255,255,255,${0.9 * core})`)
      g.addColorStop(1, 'rgba(190,215,255,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, cy, rr, 0, TAU)
      ctx.fill()
    }
  }

  // galaksi pelensa (oranye) di depan
  if (alpha > 0.01) {
    const g = ctx.createRadialGradient(lx, cy, 0, lx, cy, 38)
    g.addColorStop(0, `rgba(255,238,205,${0.95 * alpha})`)
    g.addColorStop(0.16, `rgba(255,192,112,${0.8 * alpha})`)
    g.addColorStop(0.5, `rgba(255,150,60,${0.22 * alpha})`)
    g.addColorStop(1, 'rgba(255,140,50,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(lx, cy, 38, 0, TAU)
    ctx.fill()
  }
}