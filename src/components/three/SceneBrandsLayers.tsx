import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  createGlowTexture,
  createRoundedRectShape,
  createSlabLabelTexture,
} from './sharedMaterials'

interface SceneBrandsLayersProps {
  active: boolean
  hoveredBrand: 'jenvox' | 'zentra' | null
}

/**
 * 04. Brands Ecosystem Hero 3D Sculpture:
 * 3 stacked isometric glass platforms ("JENVOX INTERNALS LLP", "ZENTRA",
 * and a bright luminous foundation core layer).
 */
export const SceneBrandsLayers: React.FC<SceneBrandsLayersProps> = ({
  active,
  hoveredBrand,
}) => {
  const rootRef = useRef<THREE.Group>(null)
  const stackRef = useRef<THREE.Group>(null)
  const topSlabRef = useRef<THREE.Group>(null)
  const midSlabRef = useRef<THREE.Group>(null)
  const botSlabRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const { slabGeo, edgesGeo } = useMemo(() => {
    const shape = createRoundedRectShape(2.6, 2.6, 0.24)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    })
    geo.rotateX(-Math.PI / 2)
    geo.center()
    const edges = new THREE.EdgesGeometry(geo, 16)
    return { slabGeo: geo, edgesGeo: edges }
  }, [])

  const jenvoxTex = useMemo(
    () =>
      createSlabLabelTexture(
        'JENVOX',
        'INTERNALS LLP',
        'rgba(255, 107, 0, 0.18)'
      ),
    []
  )

  const zentraTex = useMemo(
    () => createSlabLabelTexture('ZENTRA', undefined, 'rgba(34, 50, 66, 0.14)'),
    []
  )

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255,107,0,0.85)',
        'rgba(34,50,66,0.3)',
        'rgba(249,249,247,0)',
        128
      ),
    []
  )

  useFrame((state) => {
    if (
      !rootRef.current ||
      !stackRef.current ||
      !topSlabRef.current ||
      !midSlabRef.current ||
      !botSlabRef.current
    ) {
      return
    }
    if (!active) return

    const t = state.clock.elapsedTime
    stackRef.current.rotation.y = THREE.MathUtils.lerp(
      stackRef.current.rotation.y,
      -0.64 + state.pointer.x * 0.24,
      0.06
    )
    stackRef.current.rotation.x = THREE.MathUtils.lerp(
      stackRef.current.rotation.x,
      0.46 - state.pointer.y * 0.14,
      0.06
    )

    const gap = hovered || hoveredBrand ? 0.92 : 0.72
    const topBoost = hoveredBrand === 'jenvox' ? 0.26 : 0
    const midBoost = hoveredBrand === 'zentra' ? 0.22 : 0

    topSlabRef.current.position.y = THREE.MathUtils.lerp(
      topSlabRef.current.position.y,
      gap + topBoost + Math.sin(t * 1.2) * 0.04,
      0.08
    )
    midSlabRef.current.position.y = THREE.MathUtils.lerp(
      midSlabRef.current.position.y,
      midBoost + Math.sin(t * 1.2 + 0.9) * 0.04,
      0.08
    )
    botSlabRef.current.position.y = THREE.MathUtils.lerp(
      botSlabRef.current.position.y,
      -gap + Math.sin(t * 1.2 + 1.8) * 0.04,
      0.08
    )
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
      {/* Bottom soft JENVOX orange aura */}
      <sprite position={[0, -0.75, -0.8]} scale={[5.6, 4.4, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff6b00"
          opacity={0.2}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>

      <group ref={stackRef}>
        {/* Top Layer: JENVOX INTERNALS LLP */}
        <group ref={topSlabRef} position={[0, 0.72, 0]}>
          <mesh geometry={slabGeo}>
            <meshPhysicalMaterial
              color="#f7f5f0"
              metalness={0.12}
              roughness={0.12}
              clearcoat={1}
              transparent
              opacity={0.96}
              envMapIntensity={2}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.072, 0]}>
            <planeGeometry args={[2.35, 2.35]} />
            <meshBasicMaterial map={jenvoxTex} transparent opacity={0.98} />
          </mesh>
          <lineSegments geometry={edgesGeo}>
            <lineBasicMaterial
              color={hoveredBrand === 'jenvox' ? '#ff6b00' : '#223242'}
              transparent
              opacity={hoveredBrand === 'jenvox' ? 0.95 : 0.48}
            />
          </lineSegments>
        </group>

        {/* Middle Layer: ZENTRA */}
        <group ref={midSlabRef} position={[0, 0, 0]}>
          <mesh geometry={slabGeo}>
            <meshPhysicalMaterial
              color="#f2efe9"
              metalness={0.14}
              roughness={0.12}
              clearcoat={1}
              transparent
              opacity={0.93}
              emissive={hoveredBrand === 'zentra' ? '#ff6b00' : '#cbd5e1'}
              emissiveIntensity={hoveredBrand === 'zentra' ? 0.18 : 0.06}
              envMapIntensity={2.1}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.072, 0]}>
            <planeGeometry args={[2.35, 2.35]} />
            <meshBasicMaterial map={zentraTex} transparent opacity={0.96} />
          </mesh>
          <lineSegments geometry={edgesGeo}>
            <lineBasicMaterial
              color={hoveredBrand === 'zentra' ? '#ff6b00' : '#475569'}
              transparent
              opacity={hoveredBrand === 'zentra' ? 0.95 : 0.45}
            />
          </lineSegments>
        </group>

        {/* Bottom Luminous JENVOX Orange-Navy Core Slab */}
        <group ref={botSlabRef} position={[0, -0.72, 0]}>
          <mesh geometry={slabGeo}>
            <meshPhysicalMaterial
              color="#ff6b00"
              emissive="#ff7a1a"
              emissiveIntensity={0.28}
              metalness={0.22}
              roughness={0.18}
              transparent
              opacity={0.92}
            />
          </mesh>
          <lineSegments geometry={edgesGeo}>
            <lineBasicMaterial color="#0b131b" transparent opacity={0.55} />
          </lineSegments>
        </group>
      </group>
    </group>
  )
}
