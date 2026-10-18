import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

interface SceneHomePrismProps {
  active: boolean
  onPulse?: () => void
}

/**
 * 01. Home Hero 3D Sculpture:
 * Authentic 3D layered JENVOX "J" brand emblem crafted from three interlocking
 * beveled planes (tangerine-orange top wing, brushed slate-navy sweeping stem,
 * and deep charcoal-navy base wing), encircled by a subtle orbital ring.
 */
export const SceneHomePrism: React.FC<SceneHomePrismProps> = ({ active, onPulse }) => {
  const rootRef = useRef<THREE.Group>(null)
  const logoRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Group>(null)
  const flareRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 })

  const {
    orangeGeo,
    orangeEdges,
    stemGeo,
    stemEdges,
    baseGeo,
    baseEdges,
  } = useMemo(() => {
    // Coordinate helper: map 0..100 x 0..76 logo canvas to centered Three.js world space
    const pt = (x: number, y: number): [number, number] => [
      (x - 50) * 0.036,
      (38 - y) * 0.036,
    ]

    // 1. Top Orange Wing
    const sOrange = new THREE.Shape()
    sOrange.moveTo(...pt(29, 36.5))
    sOrange.lineTo(...pt(49.5, 9.5))
    sOrange.quadraticCurveTo(...pt(54.5, 3.2), ...pt(62.5, 3.2))
    sOrange.lineTo(...pt(95.5, 3.2))
    sOrange.quadraticCurveTo(...pt(90.5, 13.5), ...pt(84.5, 20.5))
    sOrange.quadraticCurveTo(...pt(77.5, 27.5), ...pt(61.0, 29.2))
    sOrange.quadraticCurveTo(...pt(44.0, 31.0), ...pt(29, 36.5))
    sOrange.closePath()

    // 2. Sweeping Slate-Navy Middle Stem
    const sStem = new THREE.Shape()
    sStem.moveTo(...pt(90.5, 13.5))
    sStem.lineTo(...pt(69.5, 49.0))
    sStem.quadraticCurveTo(...pt(56.0, 71.5), ...pt(34.0, 73.5))
    sStem.lineTo(...pt(6.0, 73.5))
    sStem.quadraticCurveTo(...pt(27.5, 68.5), ...pt(39.0, 52.0))
    sStem.lineTo(...pt(52.5, 33.5))
    sStem.quadraticCurveTo(...pt(59.0, 24.5), ...pt(72.5, 23.2))
    sStem.quadraticCurveTo(...pt(83.0, 22.0), ...pt(90.5, 13.5))
    sStem.closePath()

    // 3. Bottom-Left Deep Charcoal-Navy Base Wing
    const sBase = new THREE.Shape()
    sBase.moveTo(...pt(5.5, 73.5))
    sBase.lineTo(...pt(19.5, 55.5))
    sBase.quadraticCurveTo(...pt(22.8, 51.5), ...pt(28.5, 51.5))
    sBase.lineTo(...pt(51.5, 51.5))
    sBase.quadraticCurveTo(...pt(41.0, 68.0), ...pt(21.0, 73.5))
    sBase.lineTo(...pt(5.5, 73.5))
    sBase.closePath()

    const optsMain: THREE.ExtrudeGeometryOptions = {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 28,
    }

    const optsThin: THREE.ExtrudeGeometryOptions = {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 28,
    }

    const gOrange = new THREE.ExtrudeGeometry(sOrange, optsMain)
    gOrange.translate(0, 0, -0.12)
    const eOrange = new THREE.EdgesGeometry(gOrange, 22)

    const gStem = new THREE.ExtrudeGeometry(sStem, optsMain)
    gStem.translate(0, 0, -0.12)
    const eStem = new THREE.EdgesGeometry(gStem, 22)

    const gBase = new THREE.ExtrudeGeometry(sBase, optsThin)
    gBase.translate(0, 0, -0.1)
    const eBase = new THREE.EdgesGeometry(gBase, 22)

    return {
      orangeGeo: gOrange,
      orangeEdges: eOrange,
      stemGeo: gStem,
      stemEdges: eStem,
      baseGeo: gBase,
      baseEdges: eBase,
    }
  }, [])

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255, 107, 0, 0.85)',
        'rgba(34, 50, 66, 0.28)',
        'rgba(249, 249, 247, 0)',
        128
      ),
    []
  )

  useFrame((state, delta) => {
    if (!rootRef.current || !logoRef.current || !ringRef.current || !flareRef.current) return
    if (!active) return

    const t = state.clock.elapsedTime
    logoRef.current.position.y = Math.sin(t * 1.15) * 0.09

    const targetRotY = -0.18 + state.pointer.x * 0.24 + dragRef.current.rotY
    const targetRotX = 0.08 - state.pointer.y * 0.16 + dragRef.current.rotX

    logoRef.current.rotation.y = THREE.MathUtils.lerp(
      logoRef.current.rotation.y,
      targetRotY,
      0.06
    )
    logoRef.current.rotation.x = THREE.MathUtils.lerp(
      logoRef.current.rotation.x,
      targetRotX,
      0.06
    )
    logoRef.current.rotation.z = Math.sin(t * 0.65) * 0.025

    ringRef.current.rotation.z = -0.28 + Math.sin(t * 0.45) * 0.04

    const speed = hovered ? 1.55 : 0.72
    const angle = t * speed
    const rx = 2.08
    const ry = 2.08
    flareRef.current.position.set(Math.cos(angle) * rx, Math.sin(angle) * ry, 0)

    if (!dragRef.current.active) {
      dragRef.current.rotY = THREE.MathUtils.lerp(dragRef.current.rotY, 0, delta * 0.6)
      dragRef.current.rotX = THREE.MathUtils.lerp(dragRef.current.rotX, 0, delta * 0.6)
    }
  })

  return (
    <group
      ref={rootRef}
      position={[0, 0, 0]}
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
        onPulse?.()
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return
        const dx = e.clientX - dragRef.current.lastX
        const dy = e.clientY - dragRef.current.lastY
        dragRef.current.rotY += dx * 0.008
        dragRef.current.rotX += dy * 0.006
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
      }}
      onPointerUp={() => {
        dragRef.current.active = false
        document.body.style.cursor = hovered ? 'grab' : 'auto'
      }}
    >
      {/* Subtle warm-orange & indigo studio glow behind the JENVOX emblem */}
      <sprite position={[0.1, 0.15, -1.4]} scale={[5.4, 5.4, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#ff7a1a"
          opacity={hovered ? 0.24 : 0.15}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>

      <pointLight
        position={[1.4, 1.6, 2.2]}
        intensity={hovered ? 3.8 : 2.6}
        color="#ff8a3d"
        distance={6}
      />

      {/* Sculpted 3-Piece 3D JENVOX Brand Emblem */}
      <group ref={logoRef} scale={1.06}>
        {/* Layer 1: Top Vibrant Tangerine-Orange Wing */}
        <group position={[0, 0, 0.075]}>
          <mesh geometry={orangeGeo}>
            <meshPhysicalMaterial
              color="#ff6b00"
              emissive="#ff5500"
              emissiveIntensity={hovered ? 0.22 : 0.12}
              metalness={0.22}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.0}
            />
          </mesh>
          <lineSegments geometry={orangeEdges}>
            <lineBasicMaterial color="#ffb37a" transparent opacity={0.5} />
          </lineSegments>
        </group>

        {/* Layer 2: Middle Sweeping Slate-Navy Ribbon Stem */}
        <group position={[0, 0, 0]}>
          <mesh geometry={stemGeo}>
            <meshPhysicalMaterial
              color="#223242"
              metalness={0.48}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.1}
            />
          </mesh>
          <lineSegments geometry={stemEdges}>
            <lineBasicMaterial color="#64748b" transparent opacity={0.48} />
          </lineSegments>
        </group>

        {/* Layer 3: Bottom-Left Deep Charcoal-Navy Wing */}
        <group position={[0, 0, -0.065]}>
          <mesh geometry={baseGeo}>
            <meshPhysicalMaterial
              color="#0b131b"
              metalness={0.42}
              roughness={0.26}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
              envMapIntensity={1.8}
            />
          </mesh>
          <lineSegments geometry={baseEdges}>
            <lineBasicMaterial color="#475569" transparent opacity={0.45} />
          </lineSegments>
        </group>
      </group>

      {/* Subtle Tilted Elliptical Orbital Ring in JENVOX slate-navy + orange */}
      <group ref={ringRef} rotation={[-1.12, 0.26, -0.28]} scale={[1.04, 0.84, 1]}>
        <mesh>
          <torusGeometry args={[2.08, 0.017, 16, 140]} />
          <meshBasicMaterial
            color="#223242"
            transparent
            opacity={hovered ? 0.72 : 0.42}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[2.08, 0.048, 12, 120]} />
          <meshBasicMaterial
            color="#ff6b00"
            transparent
            opacity={hovered ? 0.22 : 0.1}
            blending={THREE.NormalBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Orbiting energy flare node */}
        <group ref={flareRef}>
          <mesh>
            <sphereGeometry args={[0.064, 16, 16]} />
            <meshBasicMaterial color="#ff6b00" />
          </mesh>
          <sprite scale={[0.76, 0.76, 1]}>
            <spriteMaterial
              map={glowTex}
              color="#ff7a1a"
              transparent
              opacity={0.72}
              blending={THREE.NormalBlending}
              depthWrite={false}
            />
          </sprite>
        </group>
      </group>
    </group>
  )
}
