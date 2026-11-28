// Fisika & state bersama untuk adegan gravitational lensing.
// Dipakai oleh adegan 3D (Lensing.jsx) dan grafik HTML (LensHud.jsx).

export const CYCLE = 15        // detik per siklus (lensa melintas dari kiri ke kanan)
export const U_MAX = 4.4       // jarak awal/akhir lensa, dalam satuan radius Einstein
export const RHO = 0.34        // ukuran sumber (galaksi latar), dalam satuan radius Einstein

// Nilai yang diperbarui adegan 3D tiap frame, dibaca grafik HUD
export const lensState = { p: 0, ub: -U_MAX, alpha: 0 }

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// posisi lensa relatif terhadap sumber, p = 0..1 sepanjang satu siklus
export const ubAt = (p) => -U_MAX + 2 * U_MAX * p

// lensa memudar masuk di awal siklus dan memudar keluar di akhir (bukan bolak-balik)
export const alphaAt = (p) => smooth(0, 0.08, p) * (1 - smooth(0.92, 1, p))

// Pembesaran cahaya untuk lensa titik (kurva Paczynski): A(u) = (u^2 + 2) / (u * sqrt(u^2 + 4))
export const magnification = (u) => (u * u + 2) / (u * Math.sqrt(u * u + 4))

// Kecerahan galaksi latar dengan sumber berukuran terbatas (puncaknya tidak tak hingga)
export const brightness = (ub) => magnification(Math.hypot(ub, 0.55 * RHO))