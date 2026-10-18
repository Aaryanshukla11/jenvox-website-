import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture, createRoundedRectShape } from './sharedMaterials'

/**
 * 02. About Hero 3D Sculpture:
 * 4 cascading translucent smoked-glass plates receding in 3D space with
 * bright rim edges and depth-layered mouse parallax.
 */
export const SceneAboutSlabs: React.FC<{ active: boolean }> = ({ active }) => {
  const rootRef = useRef<THREE.Group>(null)
  const platesRef = useRef<(THREE.Group | null)[]>([])
  const [hovered, setHovered] = useState(false)

  const { slabGeo, edgesGeo } = useMemo(() => {
    const shape = createRoundedRectShape(2.15, 2.35, 0.14)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3,
    })
    geo.center()
    const edges = new THREE.EdgesGeometry(geo, 16)
    return { slabGeo: geo, edgesGeo: edges }
  }, [])

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255,107,0,0.85)',
        'rgba(34,50,66,0.35)',
        'rgba(249,249,247,0)',
        128
      ),
    []
  )

  const plateConfigs = useMemo(
    () => [
      { pos: [-0.35, 0.35, 0.65], scale: 1.0, opacity: 0.56, rim: 0.78 },
      { pos: [0.22, 0.08, 0.05], scale: 0.88, opacity: 0.42, rim: 0.55 },
      { pos: [0.78, -0.22, -0.58], scale: 0.76, opacity: 0.34, rim: 0.42 },
      { pos: [1.32, -0.48, -1.2], scale: 0.64, opacity: 0.25, rim: 0.3 },
    ],
    []
  )

  useFrame((state) => {
    if (!rootRef.current) return
    if (!active) return

    const t = state.clock.elapsedTime
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      -0.46 + state.pointer.x * 0.22,
      0.06
    )
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      0.1 - state.pointer.y * 0.14,
      0.06
    )

    platesRef.current.forEach((plate, idx) => {
      if (!plate) return
      const cfg = plateConfigs[idx]
      const spread = hovered ? 1.24 : 1
      const bob = Math.sin(t * 1.1 + idx * 0.7) * 0.055
      plate.position.x = THREE.MathUtils.lerp(
        plate.position.x,
        cfg.pos[0] * spread + state.pointer.x * (0.14 - idx * 0.03),
        0.07
      )
      plate.position.y = THREE.MathUtils.lerp(
        plate.position.y,
        cfg.pos[1] * spread + bob,
        0.07
      )
      plate.position.z = THREE.MathUtils.lerp(plate.position.z, cfg.pos[2] * spread, 0.07)
    })
  })

  return (
    <group
      ref={rootRef}
      position={[0, 0, 0]}
      scale={0.86}
      visible={active}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sprite position={[0.1, 0, -1.5]} scale={[5.4, 5.4, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff6b00"
          opacity={hovered ? 0.2 : 0.12}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>

      {plateConfigs.map((cfg, idx) => (
        <group
          key={idx}
          ref={(el) => {
            platesRef.current[idx] = el
          }}
          position={cfg.pos as [number, number, number]}
          scale={cfg.scale}
        >
          <mesh geometry={slabGeo}>
            <meshPhysicalMaterial
              color={idx === 0 ? '#0f1822' : idx === 1 ? '#223242' : '#475569'}
              metalness={0.3}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.05}
              transparent
              opacity={Math.min(0.9, cfg.opacity + 0.28)}
              envMapIntensity={2.1}
            />
          </mesh>
          <lineSegments geometry={edgesGeo}>
            <lineBasicMaterial
              color={idx === 0 ? '#ff6b00' : '#ff8533'}
              transparent
              opacity={hovered ? Math.min(1, cfg.rim + 0.2) : cfg.rim * 0.85}
            />
          </lineSegments>
        </group>
      ))}
    </group>
  )
}
