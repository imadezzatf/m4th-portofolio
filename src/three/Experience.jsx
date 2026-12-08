import { Canvas } from '@react-three/fiber'
import { useLocation } from 'react-router-dom'
import Stars from './Stars'
import CameraRig from './CameraRig'
import GreatAttractor from './GreatAttractor'
import SolarSystem from './SolarSystem'
import Orbits from './Orbits'
import Lensing from './Lensing'
import { GALAXY_CENTER, SOLAR_CENTER, WRITING_CENTER, LENS_CENTER } from '../config'

function Scene({ pathname }) {
    // '/writing/judul-tulisan' → '/writing' (adegan ditentukan bagian pertama alamat)
    const section = '/' + (pathname.split('/')[1] ?? '')

    return (
        <>
            <color attach="background" args={['#030304']} />

            <Stars />
            <gridHelper args={[300, 150, '#1b1b22', '#0d0d12']} position={[0, -3, 0]} />

            {pathname === '/' && (
                <group position={LENS_CENTER}>
                    <Lensing active />
                </group>
            )}

            {pathname === '/projects' && (
                <group position={GALAXY_CENTER}>
                    <GreatAttractor active />
                </group>
            )}

            {pathname.startsWith('/writing') && (
                <group position={WRITING_CENTER}>
                    <Orbits active />
                </group>
            )}

            {pathname === '/cabinet' && (
                <group position={SOLAR_CENTER}>
                    <SolarSystem active />
                </group>
            )}

            <CameraRig path={section} />
        </>
    )
}

export default function Experience() {
    const { pathname } = useLocation()

    return (
        <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 34, 62], fov: 55 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
            <Scene pathname={pathname} />
        </Canvas>
    )
}
