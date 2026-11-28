import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { lensState, ubAt, brightness } from '../three/lensPhysics'

const W = 170
const H = 92

// Grafik kecerahan terhadap waktu (pojok kanan bawah) + deskripsi (pojok kiri bawah).
// Hanya tampil di halaman about.
export default function LensHud() {
  const { pathname } = useLocation()
  const show = pathname === '/'
  const ref = useRef(null)

  useEffect(() => {
    if (!show) return
    const cv = ref.current
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = W * dpr
    cv.height = H * dpr
    const ctx = cv.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e8a366'

    // kurva dihitung sekali dari rumus yang sama dengan adegan 3D
    const N = 140
    const ys = Array.from({ length: N + 1 }, (_, i) => brightness(ubAt(i / N)))
    const ymax = Math.max(...ys) * 1.08
    const X = (p) => 6 + p * (W - 12)
    const Y = (a) => H - 6 - ((a - 1) / (ymax - 1)) * (H - 14)

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // sumbu
      ctx.strokeStyle = 'rgba(232,230,225,0.35)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(5.5, 2)
      ctx.lineTo(5.5, H - 5.5)
      ctx.lineTo(W - 2, H - 5.5)
      ctx.stroke()

      // kurva penuh (redup)
      ctx.strokeStyle = accent
      ctx.globalAlpha = 0.22
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ys.forEach((a, i) => (i ? ctx.lineTo(X(i / N), Y(a)) : ctx.moveTo(X(0), Y(a))))
      ctx.stroke()

      // bagian yang sudah dilewati (terang) + titik penanda
      const p = lensState.p
      const vis = 0.3 + 0.7 * lensState.alpha
      ctx.globalAlpha = vis
      ctx.lineWidth = 1.8
      ctx.beginPath()
      const k = Math.floor(p * N)
      for (let i = 0; i <= k; i++) {
        const x = X(i / N), y = Y(ys[i])
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      const dx = X(p), dy = Y(brightness(lensState.ub))
      ctx.lineTo(dx, dy)
      ctx.stroke()

      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(dx, dy, 2.8, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [show])

  return (
    <div className={`lens-hud ${show ? 'show' : ''}`} aria-hidden={!show}>
      <div className="lens-desc">
        <h4>gravitational lensing</h4>
        <p>
          Massive objects bend spacetime. Light from a distant galaxy curves around a galaxy in front of it,
          so Earth sees arcs, a ring, or a brighter galaxy as the two line up.
        </p>
      </div>

      <div className="lens-graph">
        <span className="gy">brightness</span>
        <div className="gcol">
          <canvas ref={ref} />
          <span className="gx">time</span>
        </div>
      </div>
    </div>
  )
}