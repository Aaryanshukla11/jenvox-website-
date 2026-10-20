import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

/** Cohesive 3D Gyroscope Core sculpture for the Blog & Engineering Insights view */
export const SceneBlogNexus: React.FC<{ active: boolean }> = ({ active }) => {
  const rootRef = useRef<THREE.Group>(null)
  const r1Ref = useRef<THREE.Mesh>(null)
  const r2Ref = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255,255,255,1)',
        'rgba(165,180,252,0.55)',
        'rgba(124,58,237,0)',
        128
      ),
    []
  )

  useFrame((state) => {
    if (!rootRef.current || !r1Ref.current || !r2Ref.current || !coreRef.current) return
    if (!active) return

    const t = state.clock.elapsedTime
    r1Ref.current.rotation.x = t * 0.38
    r1Ref.current.rotation.y = t * 0.25
    r2Ref.current.rotation.y = -t * 0.42
    r2Ref.current.rotation.z = t * 0.3
    coreRef.current.rotation.y = t * 0.5
    coreRef.current.rotation.x = Math.sin(t * 0.7) * 0.3
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      state.pointer.x * 0.22,
      0.05
    )
  })

  return (
    <group ref={rootRef} position={[0, 0, 0]} scale={0.88} visible={active}>
      <sprite position={[0, 0, -1]} scale={[4.8, 4.8, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff6b00"
          opacity={0.18}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshPhysicalMaterial
          color="#0f1822"
          metalness={0.55}
          roughness={0.14}
          clearcoat={1}
          emissive="#ff6b00"
          emissiveIntensity={0.22}
          envMapIntensity={2}
        />
      </mesh>
      <mesh ref={r1Ref}>
        <torusGeometry args={[1.32, 0.024, 16, 100]} />
        <meshBasicMaterial color="#ff6b00" transparent opacity={0.72} />
      </mesh>
      <mesh ref={r2Ref}>
        <torusGeometry args={[1.65, 0.018, 16, 100]} />
        <meshBasicMaterial color="#223242" transparent opacity={0.55} />
      </mesh>
    </group>
  )
}
