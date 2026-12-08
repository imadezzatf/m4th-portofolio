import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { GALAXY_CENTER, SOLAR_CENTER, WRITING_CENTER } from '../config'

// narrow = pengaturan khusus layar sempit (HP portrait):
//   gain/max → seberapa jauh kamera mundur, dx → geser ke samping supaya adegan di tengah
const VIEWS = {
  '/':         { pos: [0, 18, 76],   look: [0, 8, 40], narrow: { pos: [0, 18, 84], look: [0, 8, 40], roll: true } },
  '/projects': { pos: [-4, 12, -38], look: GALAXY_CENTER, narrow: { roll: true } },
  '/writing':  { pos: [-70, 34, 52], look: WRITING_CENTER },
  '/cabinet':  { pos: [70, 26, 48],  look: SOLAR_CENTER },
}

export default function CameraRig({ path }) {
  const controls = useRef()
  const animating = useRef(true)
  const goal = useRef(new THREE.Vector3())
  const aim = useRef(new THREE.Vector3())
  const width = useThree((s) => s.size.width)
  const height = useThree((s) => s.size.height)
  const aspect = width / height
  const narrow = aspect < 1.2
  const isProjects = path === '/projects'

  // meluncur ulang saat pindah halaman atau lebar layar berubah (misalnya HP diputar)
  useEffect(() => {
    animating.current = true
  }, [path, width, height])

  useFrame(({ camera, size }, dt) => {
    const c = controls.current
    if (!c || !animating.current) return

    const base = VIEWS[path] ?? VIEWS['/']
    const speed = 2.5

    // layar sempit → mundurkan kamera supaya adegan tidak terpotong
    const aspect = size.width / size.height
    const isNarrow = aspect < 1.2
    const v = narrow && base.narrow?.pos
      ? { ...base, pos: base.narrow.pos, look: base.narrow.look }
      : base
    const gain = base.narrow?.gain ?? 0.9
    const max = base.narrow?.max ?? 2
    const k = isNarrow && !base.narrow?.pos ? Math.min(max, 1 + (1.2 - aspect) * gain) : 1
    const dx = isNarrow && !base.narrow?.pos ? base.narrow?.dx ?? 0 : 0

    // Put wide scenes along the phone's tall axis so their key parts fit.
    camera.up.set(isNarrow && base.narrow?.roll ? 1 : 0, isNarrow && base.narrow?.roll ? 0 : 1, 0)

    goal.current.set(
      dx + v.look[0] + (v.pos[0] - v.look[0]) * k,
      v.look[1] + (v.pos[1] - v.look[1]) * k,
      v.look[2] + (v.pos[2] - v.look[2]) * k
    )

    camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.current.x, speed, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.current.y, speed, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.current.z, speed, dt)

    aim.current.set(v.look[0] + dx, v.look[1], v.look[2])
    c.target.x = THREE.MathUtils.damp(c.target.x, aim.current.x, speed, dt)
    c.target.y = THREE.MathUtils.damp(c.target.y, aim.current.y, speed, dt)
    c.target.z = THREE.MathUtils.damp(c.target.z, aim.current.z, speed, dt)

    // berhenti hanya kalau posisi kamera DAN titik pandangnya sudah sampai
    if (camera.position.distanceTo(goal.current) < 0.02 && c.target.distanceTo(aim.current) < 0.02) {
      animating.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.5}
      minDistance={narrow ? (isProjects ? 32 : 28) : (isProjects ? 23 : 28)}
      maxDistance={narrow ? 78 : (isProjects ? 48 : 72)}
      maxPolarAngle={Math.PI / 2 - 0.02}
      onStart={() => { animating.current = false }}
    />
  )
}
