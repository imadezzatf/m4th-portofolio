import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Glow from './Glow'
import { makeEarthCanvas } from './earth'

// Shared Earth appearance for About, Writing, and the solar system.
export default function Earth({ position = [0, 0, 0], radius = 1.5 }) {
  const map = useMemo(() => {
    const texture = new THREE.CanvasTexture(makeEarthCanvas())
    texture.colorSpace = THREE.SRGBColorSpace
    texture.wrapS = THREE.RepeatWrapping
    return texture
  }, [])
  const mapRef = useRef(map)

  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(radius, 64, 48)
    const normals = geo.attributes.normal
    const colors = new Float32Array(normals.count * 3)
    const light = new THREE.Vector3(0.8, 0.35, 0.5).normalize()

    for (let i = 0; i < normals.count; i++) {
      const dot = Math.max(0, normals.getX(i) * light.x + normals.getY(i) * light.y + normals.getZ(i) * light.z)
      const t = Math.min(1, dot / 0.6)
      const shade = 0.16 + 0.9 * (t * t * (3 - 2 * t))
      colors[i * 3] = colors[i * 3 + 1] = colors[i * 3 + 2] = shade
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [radius])

  useFrame((_, dt) => {
    mapRef.current.offset.x = (mapRef.current.offset.x + dt * 0.012) % 1
  })

  return (
    <group position={position}>
      <mesh geometry={geometry}>
        <meshBasicMaterial map={map} vertexColors toneMapped={false} />
      </mesh>
      <Glow size={radius * 4.2} color="#6fb4ff" opacity={0.5} />
    </group>
  )
}
