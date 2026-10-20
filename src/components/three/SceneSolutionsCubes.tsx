import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

interface SceneSolutionsCubesProps {
  active: boolean
  hoveredCardIndex: number | null
}

/**
 * 03. Solutions Hero 3D Sculpture:
 * Asymmetrical cluster of beveled dark-glass cubes illuminated from within by
 * glowing royal-violet point lights. Reacts when hovering solution cards.
 */
export const SceneSolutionsCubes: React.FC<SceneSolutionsCubesProps> = ({
  active,
  hoveredCardIndex,
}) => {
  const rootRef = useRef<THREE.Group>(null)
  const clusterRef = useRef<THREE.Group>(null)
  const cubeRefs = useRef<(THREE.Group | null)[]>([])
  const [hovered, setHovered] = useState(false)
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 })

  const cubes = useMemo(
    () => [
      { pos: [-0.85, 0.55, 0.35], size: 0.92, rot: [0.2, 0.35, 0.1] },
      { pos: [0.15, 0.85, -0.15], size: 0.98, rot: [-0.15, 0.25, 0.25] },
      { pos: [1.05, 0.32, 0.25], size: 0.88, rot: [0.12, -0.35, -0.1] },
      { pos: [-0.25, -0.15, 0.72], size: 0.95, rot: [0.3, 0.15, -0.2] },
      { pos: [0.55, -0.45, 0.48], size: 0.86, rot: [-0.22, 0.4, 0.15] },
      { pos: [-1.15, -0.48, -0.2], size: 0.84, rot: [0.15, -0.2, 0.32] },
      { pos: [0.22, -0.95, -0.35], size: 0.78, rot: [-0.1, 0.5, -0.18] },
      { pos: [1.22, -0.62, -0.45], size: 0.76, rot: [0.25, -0.3, 0.12] },
    ],
    []
  )

  const edgeBoxGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), [])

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

  useFrame((state, delta) => {
    if (!rootRef.current || !clusterRef.current) return
    if (!active) return

    const t = state.clock.elapsedTime
    const cardTilt = hoveredCardIndex !== null ? (hoveredCardIndex - 2.5) * 0.14 : 0

    clusterRef.current.rotation.y = THREE.MathUtils.lerp(
      clusterRef.current.rotation.y,
      t * 0.12 + state.pointer.x * 0.25 + cardTilt + dragRef.current.rotY,
      0.05
    )
    clusterRef.current.rotation.x = THREE.MathUtils.lerp(
      clusterRef.current.rotation.x,
      0.22 - state.pointer.y * 0.18 + dragRef.current.rotX,
      0.05
    )

    cubeRefs.current.forEach((cube, idx) => {
      if (!cube) return
      const cfg = cubes[idx]
      const isHighlighted = hoveredCardIndex !== null && idx % 6 === hoveredCardIndex
      const expand = isHighlighted ? 1.18 : hovered ? 1.08 : 1
      const bob = Math.sin(t * 1.4 + idx * 0.8) * 0.045
      cube.position.x = THREE.MathUtils.lerp(cube.position.x, cfg.pos[0] * expand, 0.08)
      cube.position.y = THREE.MathUtils.lerp(cube.position.y, cfg.pos[1] * expand + bob, 0.08)
      cube.position.z = THREE.MathUtils.lerp(cube.position.z, cfg.pos[2] * expand, 0.08)
    })

    if (!dragRef.current.active) {
      dragRef.current.rotY = THREE.MathUtils.lerp(dragRef.current.rotY, 0, delta * 0.6)
      dragRef.current.rotX = THREE.MathUtils.lerp(dragRef.current.rotX, 0, delta * 0.6)
    }
  })

  return (
    <group
      ref={rootRef}
      position={[0, 0, 0]}
      scale={0.86}
      visible={active}
      onPointerOver={() => {
        setHovered(true)
        document.body.style.cursor = 'grab'
      }}
      onPointerOut={() => {
        setHovered(false)
        dragRef.current.active = false
        document.body.style.cursor = 'auto'
      }}
      onPointerDown={(e) => {
        e.stopPropagation()
        dragRef.current.active = true
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
        document.body.style.cursor = 'grabbing'
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return
        dragRef.current.rotY += (e.clientX - dragRef.current.lastX) * 0.008
        dragRef.current.rotX += (e.clientY - dragRef.current.lastY) * 0.006
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
      }}
      onPointerUp={() => {
        dragRef.current.active = false
        document.body.style.cursor = hovered ? 'grab' : 'auto'
      }}
    >
      {/* Warm JENVOX orange core aura */}
      <sprite position={[0, 0, -1.2]} scale={[5.2, 5.2, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff6b00"
          opacity={hoveredCardIndex !== null ? 0.28 : 0.16}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>

      {/* Internal cluster tangerine-orange lights */}
      <pointLight position={[0, 0.2, 0.3]} intensity={5.2} color="#ff6b00" distance={5} />
      <pointLight position={[-0.8, -0.4, 0.8]} intensity={3.2} color="#ff9e5c" distance={4} />

      <group ref={clusterRef}>
        {cubes.map((cfg, idx) => {
          const isHighlighted = hoveredCardIndex !== null && idx % 6 === hoveredCardIndex
          return (
            <group
              key={idx}
              ref={(el) => {
                cubeRefs.current[idx] = el
              }}
              position={cfg.pos as [number, number, number]}
              rotation={cfg.rot as [number, number, number]}
            >
              <RoundedBox args={[cfg.size, cfg.size, cfg.size]} radius={0.07} smoothness={3}>
                <meshPhysicalMaterial
                  color={isHighlighted ? '#2b3d4f' : '#101a24'}
                  metalness={0.4}
                  roughness={0.14}
                  clearcoat={1}
                  clearcoatRoughness={0.06}
                  emissive={isHighlighted ? '#ff6b00' : '#1b2a38'}
                  emissiveIntensity={isHighlighted ? 0.36 : 0.12}
                  envMapIntensity={2.2}
                />
              </RoundedBox>
              <lineSegments geometry={edgeBoxGeo} scale={cfg.size * 1.005}>
                <lineBasicMaterial
                  color={isHighlighted ? '#ff944d' : '#ff6b00'}
                  transparent
                  opacity={isHighlighted ? 0.95 : 0.45}
                />
              </lineSegments>
            </group>
          )
        })}
      </group>
    </group>
  )
}
