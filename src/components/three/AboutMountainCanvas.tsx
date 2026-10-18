import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

const MountainMesh: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null)
  const beamRef = useRef<THREE.Mesh>(null)

  const { geometry, wireGeometry } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(8.5, 5.2, 88, 64)
    geo.rotateX(-Math.PI / 2)

    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const dist = Math.sqrt(x * x * 0.72 + z * z * 1.1)

      // Sharp central alpine summit + branching ridges
      const ridge1 = Math.abs(Math.sin(x * 1.6 + z * 0.8)) * 0.35
      const ridge2 = Math.abs(Math.cos(x * 2.9 - z * 1.9)) * 0.18
      const peak = Math.max(0, 2.35 - dist * 0.85)
      const height = Math.pow(peak, 1.35) * 0.78 + (ridge1 + ridge2) * Math.max(0, 1 - dist * 0.25)

      pos.setY(i, height - 0.95)
    }

    geo.computeVertexNormals()
    const wire = new THREE.WireframeGeometry(geo)
    return { geometry: geo, wireGeometry: wire }
  }, [])

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255,255,255,1)',
        'rgba(199,210,254,0.65)',
        'rgba(124,58,237,0)',
        128
      ),
    []
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.14 + Math.sin(t * 0.35) * 0.04,
        0.05
      )
    }
    if (beamRef.current) {
      const mat = beamRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.75 + Math.sin(t * 2.2) * 0.15
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#1e2d3b"
          roughness={0.48}
          metalness={0.35}
          flatShading
        />
      </mesh>
      <lineSegments geometry={wireGeometry}>
        <lineBasicMaterial color="#ff6b00" transparent opacity={0.18} />
      </lineSegments>

      {/* Vertical Summit Light Beam */}
      <mesh ref={beamRef} position={[0, 2.35, 0]}>
        <cylinderGeometry args={[0.018, 0.05, 3.8, 12]} />
        <meshBasicMaterial
          color="#ff6b00"
          transparent
          opacity={0.82}
          blending={THREE.NormalBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 2.35, 0]}>
        <cylinderGeometry args={[0.14, 0.3, 3.8, 16]} />
        <meshBasicMaterial
          color="#ff944d"
          transparent
          opacity={0.2}
          blending={THREE.NormalBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Summit Flare */}
      <sprite position={[0, 1.32, 0]} scale={[1.55, 1.55, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff6b00"
          transparent
          opacity={0.62}
          blending={THREE.NormalBlending}
          depthWrite={false}
        />
      </sprite>
    </group>
  )
}

/** Inline 3D Mountain Peak Banner Canvas in JENVOX slate-navy & orange palette */
export const AboutMountainCanvas: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[210px] overflow-hidden bg-gradient-to-b from-[#f0ede8] via-[#f5f3ef] to-[#faf9f6]">
      <Canvas
        camera={{ position: [0, 0.9, 4.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} color="#ffffff" />
        <directionalLight position={[1.5, 4, 2]} intensity={2.4} color="#ffffff" />
        <directionalLight position={[-3, 1.5, -1]} intensity={1.3} color="#ff7a1a" />
        <pointLight position={[0, 1.8, 0.6]} intensity={3.5} color="#ff6b00" distance={5} />
        <MountainMesh />
      </Canvas>
      {/* Edge blend into the frosted light card */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#faf9f6] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#faf9f6] to-transparent" />
    </div>
  )
}
