import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import Galaxy from './Galaxy'
import Glow from './Glow'

const NODES = {
  dipole: [-17, 8, -3],
  hydra: [-12, 1, -2],
  centaurus: [-7, 4, 1],
  milkyWay: [-12, -5, 2],
  fornax: [-17, -8, -3],
  curtain: [-19, -3, -5],
  norma: [4, -2, 1],
  attractor: [8, 0, -1],
  shapley: [2, 10, -3],
  shapleyAttractor: [13, 5, -2],
  uksc: [17, 10, -4],
  pavoIndus: [-2, -10, -2],
  kbcVoid: [-3, -12, -5],
}

const STREAMS = [
  { nodes: ['milkyWay', 'norma', 'attractor'], color: '#f6bd76', width: 0.82 },
  { nodes: ['centaurus', 'norma', 'attractor'], color: '#c8a0ff', width: 0.76 },
  { nodes: ['hydra', 'centaurus', 'norma', 'attractor'], color: '#93aaff', width: 0.65 },
  { nodes: ['fornax', 'hydra', 'centaurus'], color: '#bc8dff', width: 0.58 },
  { nodes: ['curtain', 'milkyWay', 'norma'], color: '#8c9dff', width: 0.58 },
  { nodes: ['dipole', 'centaurus', 'norma', 'attractor'], color: '#9c83df', width: 0.72 },
  { nodes: ['pavoIndus', 'norma', 'attractor'], color: '#f2a777', width: 0.7 },
  { nodes: ['shapley', 'shapleyAttractor', 'attractor'], color: '#e6ad87', width: 0.76 },
  { nodes: ['uksc', 'shapleyAttractor', 'shapley'], color: '#9e9bea', width: 0.58 },
  { nodes: ['hydra', 'attractor'], color: '#857dc6', width: 0.5 },
  { nodes: ['milkyWay', 'centaurus', 'shapley'], color: '#cd9cb6', width: 0.48 },
]

function makeNebulaTexture(seed, tint) {
  const size = 256
  let state = seed
  const random = () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
  const octaves = [4, 8, 16, 32, 64].map((cells) => {
    const values = new Float32Array((cells + 1) * (cells + 1))
    for (let i = 0; i < values.length; i++) values[i] = random()
    return { cells, values }
  })
  const sample = ({ cells, values }, u, v) => {
    const x = u * cells
    const y = v * cells
    const x0 = Math.floor(x), y0 = Math.floor(y)
    const fx0 = x - x0, fy0 = y - y0
    const fx = fx0 * fx0 * (3 - 2 * fx0)
    const fy = fy0 * fy0 * (3 - 2 * fy0)
    const a = values[y0 * (cells + 1) + x0]
    const b = values[y0 * (cells + 1) + x0 + 1]
    const c = values[(y0 + 1) * (cells + 1) + x0]
    const d = values[(y0 + 1) * (cells + 1) + x0 + 1]
    return THREE.MathUtils.lerp(THREE.MathUtils.lerp(a, b, fx), THREE.MathUtils.lerp(c, d, fx), fy)
  }

  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')
  const image = context.createImageData(size, size)
  const color = new THREE.Color(tint).convertLinearToSRGB()
  const weights = [0.46, 0.26, 0.15, 0.085, 0.045]

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / (size - 1), v = y / (size - 1)
      let noise = 0
      for (let i = 0; i < octaves.length; i++) noise += sample(octaves[i], u, v) * weights[i]
      const radial = Math.max(0, 1 - Math.hypot((u - 0.5) * 1.8, (v - 0.5) * 1.8))
      const cloud = THREE.MathUtils.smoothstep(noise, 0.36, 0.7)
      const alpha = Math.pow(cloud, 1.35) * Math.pow(radial, 1.2) * (125 + random() * 45)
      const i = (y * size + x) * 4
      image.data[i] = Math.round(color.r * 255)
      image.data[i + 1] = Math.round(color.g * 255)
      image.data[i + 2] = Math.round(color.b * 255)
      image.data[i + 3] = Math.round(alpha)
    }
  }

  context.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  return texture
}

function makeStarTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.12, 'rgba(255,255,255,0.84)')
  gradient.addColorStop(0.42, 'rgba(255,255,255,0.24)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function NebulaClouds({ textures }) {
  const clouds = [
    { position: [-12, 6, -8], scale: [16, 12, 1], texture: textures.violet, opacity: 0.74 },
    { position: [-11, -5, -7], scale: [13, 9, 1], texture: textures.blue, opacity: 0.7 },
    { position: [1, 1, -7], scale: [14, 12, 1], texture: textures.gold, opacity: 0.66 },
    { position: [9, 8, -9], scale: [15, 10, 1], texture: textures.violet, opacity: 0.62 },
    { position: [-2, -10, -8], scale: [17, 8, 1], texture: textures.blue, opacity: 0.56 },
    { position: [-18, -2, -8], scale: [11, 10, 1], texture: textures.gold, opacity: 0.38 },
  ]

  return (
    <group>
      {clouds.map((cloud, index) => (
        <sprite key={index} position={cloud.position} scale={cloud.scale}>
          <spriteMaterial
            map={cloud.texture}
            transparent
            opacity={cloud.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  )
}

function makeStreams() {
  const mainStreams = STREAMS.map((stream) => {
    const points = stream.nodes.map((name) => new THREE.Vector3(...NODES[name]))
    // Give each filament a soft bend so the web reads as a flow field, not a diagram.
    const smooth = points.map((point, i) => {
      if (i === 0 || i === points.length - 1) return point
      const bend = i % 2 ? 1.15 : -1.15
      return point.clone().add(new THREE.Vector3(bend, bend * 0.34, bend * 0.45))
    })
    return { ...stream, curve: new THREE.CatmullRomCurve3(smooth) }
  })

  // Fine tendrils fan out from the attractor like the long galaxy filaments
  // in deep field maps. Fixed seed keeps the web stable between renders.
  let seed = 60217
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const tendrils = Array.from({ length: 34 }, (_, index) => {
    const angle = (index / 34) * Math.PI * 2 + (random() - 0.5) * 0.24
    const radius = 15 + random() * 13
    const lift = (random() - 0.5) * 13
    const origin = new THREE.Vector3(
      NODES.attractor[0] + (random() - 0.5) * 2.2,
      NODES.attractor[1] + (random() - 0.5) * 1.8,
      NODES.attractor[2] + (random() - 0.5) * 1.6
    )
    const end = origin.clone().add(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.68 + lift, (random() - 0.5) * 5))
    const bend = (random() - 0.5) * 8
    const middleA = origin.clone().lerp(end, 0.34).add(new THREE.Vector3(-Math.sin(angle) * bend, Math.cos(angle) * bend, (random() - 0.5) * 4))
    const middleB = origin.clone().lerp(end, 0.72).add(new THREE.Vector3(Math.sin(angle) * bend * 0.48, -Math.cos(angle) * bend * 0.48, (random() - 0.5) * 3))
    const color = random() > 0.66 ? '#f0bd83' : random() > 0.5 ? '#b5a0e9' : '#a6b8e4'
    return {
      nodes: ['attractor'],
      color,
      width: 0.38 + random() * 0.22,
      wisp: true,
      curve: new THREE.CatmullRomCurve3([origin, middleA, middleB, end]),
    }
  })

  return [...mainStreams, ...tendrils]
}

function makeWebParticles(streams) {
  let seed = 93821
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const count = 72000
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const gold = new THREE.Color('#f1b979')
  const violet = new THREE.Color('#7976c6')
  const blue = new THREE.Color('#89a7dd')
  const color = new THREE.Color()

  for (let i = 0; i < count; i++) {
    if (i < 62000) {
      const stream = streams[Math.floor(random() * streams.length)]
      const t = random()
      const point = stream.curve.getPointAt(t)
      const tangent = stream.curve.getTangentAt(t).normalize()
      const perpendicular = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize()
      const clump = random() < 0.72 ? random() * 0.62 : 0.62 + random() * 0.92
      const spread = stream.width * (0.1 + clump) * (0.38 + 0.62 * Math.sin(Math.PI * t))
      point.addScaledVector(perpendicular, (random() - 0.5) * spread * 2)
      point.z += (random() - 0.5) * 1.7
      positions.set(point.toArray(), i * 3)

      color.copy(blue).lerp(violet, random() * 0.66)
      if (t > 0.58 && (stream.nodes.includes('attractor') || stream.nodes.includes('shapleyAttractor'))) {
        color.lerp(gold, (t - 0.58) * 1.45)
      }
      color.multiplyScalar(0.48 + random() * 0.85)
    } else {
      // Sparse galaxies and stars between the brighter filaments.
      positions[i * 3] = (random() - 0.5) * 43
      positions[i * 3 + 1] = (random() - 0.5) * 30
      positions[i * 3 + 2] = (random() - 0.5) * 9
      color.copy(random() > 0.5 ? blue : violet).multiplyScalar(0.18 + random() * 0.38)
    }
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geometry
}

function FlowParticles({ streams, active }) {
  const ref = useRef()
  const perStream = 11
  const count = streams.length * perStream
  const positions = useMemo(() => new Float32Array(count * 3), [count])

  useFrame(({ clock }) => {
    if (!active || !ref.current) return
    const array = ref.current.geometry.attributes.position.array
    streams.forEach((stream, streamIndex) => {
      for (let i = 0; i < perStream; i++) {
        const progress = (clock.elapsedTime * 0.025 + i / perStream + streamIndex * 0.037) % 1
        const point = stream.curve.getPointAt(progress)
        const offset = (streamIndex * perStream + i) * 3
        array[offset] = point.x
        array[offset + 1] = point.y
        array[offset + 2] = point.z + 0.06
      }
    })
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffe1b4" size={0.13} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}

function Landmark({ position, title, subtitle, accent = false }) {
  return (
    <Html position={position} center style={{ pointerEvents: 'none' }}>
      <div className={`orbit-label${accent ? ' accent' : ''}`}>
        {title}{subtitle && <span>{subtitle}</span>}
      </div>
    </Html>
  )
}

function GalaxyNode({ position, size = 1.5, color = '#bba2ff', count = 1500 }) {
  return (
    <group position={position}>
      <Galaxy radius={size} count={count} branches={3} size={0.045} speed={0.012} inside="#ffe1b4" outside={color} />
      <Glow size={size * 2.5} color={color} opacity={0.22} />
    </group>
  )
}

function GreatAttractorNode({ active }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    if (active && ref.current) ref.current.rotation.z = clock.elapsedTime * 0.12
  })

  return (
    <group position={NODES.attractor}>
      <Glow size={10} color="#f4ad70" opacity={0.8} />
      <Glow size={18} color="#a288e8" opacity={0.26} />
      <mesh>
        <sphereGeometry args={[0.66, 32, 32]} />
        <meshBasicMaterial color="#fff0d2" />
      </mesh>
      <group ref={ref}>
        <mesh>
          <ringGeometry args={[1.1, 1.18, 96]} />
          <meshBasicMaterial color="#f6c58e" transparent opacity={0.86} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh rotation={[0.14, 0.16, 0.18]}>
          <ringGeometry args={[1.55, 1.59, 96]} />
          <meshBasicMaterial color="#b5a0fa" transparent opacity={0.48} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>
      <Landmark position={[0, -1.6, 0]} title="GREAT ATTRACTOR" accent />
    </group>
  )
}

export default function GreatAttractor({ active }) {
  const streams = useMemo(makeStreams, [])
  const web = useMemo(() => makeWebParticles(streams), [streams])
  const starTexture = useMemo(makeStarTexture, [])
  const nebulaTextures = useMemo(() => ({
    violet: makeNebulaTexture(4187, '#9a76dc'),
    blue: makeNebulaTexture(7741, '#668fda'),
    gold: makeNebulaTexture(2161, '#d99263'),
  }), [])

  return (
    <group>
      <NebulaClouds textures={nebulaTextures} />
      <points geometry={web}>
        <pointsMaterial
          map={starTexture}
          size={0.105}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.88}
          alphaTest={0.015}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {streams.map((stream, index) => (
        <Line
          key={`stream-${index}`}
          points={stream.curve.getPoints(100)}
          color={stream.color}
          transparent
          opacity={stream.wisp ? 0.13 : (index === 0 ? 0.52 : 0.2)}
          lineWidth={stream.wisp ? 0.7 : (index === 0 ? 1.35 : 0.8)}
        />
      ))}
      <FlowParticles streams={streams} active={active} />

      <GalaxyNode position={NODES.milkyWay} size={2.25} count={5800} color="#9a8cff" />
      <Glow position={NODES.milkyWay} size={5.6} color="#f3a86c" opacity={0.42} />
      <Landmark position={[-12, -7.1, 2]} title="MILKY WAY" subtitle="BIMA SAKTI" accent />

      <GalaxyNode position={NODES.norma} size={1.65} color="#e7aa73" />
      <Landmark position={[4, -4, 1]} title="NORMA CLUSTER" />
      <GalaxyNode position={NODES.centaurus} size={1.45} color="#a58bec" />
      <Landmark position={[-7, 6.3, 1]} title="CENTAURUS CLUSTER" />
      <GalaxyNode position={NODES.hydra} size={1.25} color="#819fe0" />
      <Landmark position={[-12, 3.1, -2]} title="HYDRA CLUSTER" />
      <GalaxyNode position={NODES.shapley} size={1.85} color="#e9ba8c" />
      <Landmark position={[2, 12.1, -3]} title="SHAPLEY SUPERCLUSTER" />
      <GalaxyNode position={NODES.shapleyAttractor} size={1.4} color="#d89872" />
      <Landmark position={[13, 7, -2]} title="SHAPLEY ATTRACTOR" />
      <GalaxyNode position={NODES.uksc} size={1.3} color="#a995e7" />
      <Landmark position={[17, 12, -4]} title="UKSC" />
      <GalaxyNode position={NODES.dipole} size={1.2} color="#8179ce" />
      <Landmark position={[-17, 10, -3]} title="DIPOLE REPELLER" />
      <GalaxyNode position={NODES.pavoIndus} size={1.1} color="#d99b77" />
      <Landmark position={[-2, -12.2, -2]} title="PAVO-INDUS" />

      <Landmark position={[-3, -14, -5]} title="KBC VOID" />
      <Landmark position={[-17, -10, -3]} title="FORNAX CLUSTER" />
      <Landmark position={[-20, -4.5, -5]} title="THE CURTAIN" />
      <GreatAttractorNode active={active} />
    </group>
  )
}
