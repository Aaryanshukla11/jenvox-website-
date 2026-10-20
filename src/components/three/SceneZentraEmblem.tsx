import React, { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

interface SceneZentraEmblemProps {
  active: boolean
  activeProductAccent: string | null
}

const PRODUCT_DOT_COLORS = ['#2575db', '#e85d24', '#318862', '#7868e6', '#e5ac39']

/**
 * 05. ZENTRA Products Hero 3D Sculpture:
 * Authentic two-piece sculpted 3D "Z" emblem (sweeping diagonal ribbon +
 * separated bottom-right contoured wedge) surrounded by 5 orbiting product beacons
 * matching Orbit, Forge, Canvas, Flow, and Works.
 */
export const SceneZentraEmblem: React.FC<SceneZentraEmblemProps> = ({
  active,
  activeProductAccent,
}) => {
  const rootRef = useRef<THREE.Group>(null)
  const emblemRef = useRef<THREE.Group>(null)
  const orbitRingRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 })

  const { mainGeo, mainEdges, wedgeGeo, wedgeEdges } = useMemo(() => {
    // Piece 1: Sweeping top bar + diagonal stem matching the uploaded ZENTRA Z mark
    const mainShape = new THREE.Shape()
    mainShape.moveTo(-1.18, 0.96)
    mainShape.lineTo(1.22, 0.96)
    mainShape.quadraticCurveTo(1.3, 0.94, 1.24, 0.85)
    mainShape.lineTo(-0.56, -0.96)
    mainShape.lineTo(-1.18, -0.96)
    mainShape.quadraticCurveTo(-1.26, -0.94, -1.2, -0.85)
    mainShape.lineTo(0.24, 0.56)
    mainShape.lineTo(-0.8, 0.56)
    mainShape.quadraticCurveTo(-1.08, 0.58, -1.18, 0.96)
    mainShape.closePath()

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.065,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 16,
    }

    const g1 = new THREE.ExtrudeGeometry(mainShape, extrudeOpts)
    // Translate both geometries with the exact same offset so their gap stays exact
    g1.translate(0, 0, -0.17)
    const e1 = new THREE.EdgesGeometry(g1, 18)

    // Piece 2: Separated bottom-right rounded-top wedge
    const wedgeShape = new THREE.Shape()
    wedgeShape.moveTo(0.06, -0.46)
    wedgeShape.lineTo(0.76, -0.46)
    wedgeShape.quadraticCurveTo(1.06, -0.48, 1.18, -0.92)
    wedgeShape.quadraticCurveTo(1.18, -0.96, 1.12, -0.96)
    wedgeShape.lineTo(-0.28, -0.96)
    wedgeShape.quadraticCurveTo(-0.34, -0.94, -0.28, -0.86)
    wedgeShape.lineTo(-0.08, -0.6)
    wedgeShape.quadraticCurveTo(-0.02, -0.48, 0.06, -0.46)
    wedgeShape.closePath()

    const g2 = new THREE.ExtrudeGeometry(wedgeShape, extrudeOpts)
    g2.translate(0, 0, -0.17)
    const e2 = new THREE.EdgesGeometry(g2, 18)

    return { mainGeo: g1, mainEdges: e1, wedgeGeo: g2, wedgeEdges: e2 }
  }, [])

  const glowTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(255,255,255,1)',
        'rgba(199,210,254,0.55)',
        'rgba(0,0,0,0)',
        128
      ),
    []
  )

  const auraColor = activeProductAccent ?? '#ff6b00'

  useFrame((state, delta) => {
    if (!rootRef.current || !emblemRef.current || !orbitRingRef.current) return
    if (!active) return

    const t = state.clock.elapsedTime
    emblemRef.current.position.y = Math.sin(t * 1.2) * 0.09
    emblemRef.current.rotation.y = THREE.MathUtils.lerp(
      emblemRef.current.rotation.y,
      -0.22 + state.pointer.x * 0.25 + dragRef.current.rotY,
      0.06
    )
    emblemRef.current.rotation.x = THREE.MathUtils.lerp(
      emblemRef.current.rotation.x,
      0.06 - state.pointer.y * 0.14 + dragRef.current.rotX,
      0.06
    )

    orbitRingRef.current.rotation.z = t * (hovered ? 0.42 : 0.22)

    if (!dragRef.current.active) {
      dragRef.current.rotY = THREE.MathUtils.lerp(dragRef.current.rotY, 0, delta * 0.6)
      dragRef.current.rotX = THREE.MathUtils.lerp(dragRef.current.rotX, 0, delta * 0.6)
    }
  })

  return (
    <group
      ref={rootRef}
      position={[0, 0.12, 0]}
      scale={0.84}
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
      <sprite position={[0, 0, -1.2]} scale={[5.2, 5.2, 1]}>
        <spriteMaterial
          map={glowTex}
          color={auraColor}
          opacity={activeProductAccent ? 0.34 : 0.16}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </sprite>

      <pointLight position={[0.5, 0.5, 1.5]} intensity={4.2} color={auraColor} distance={6} />

      <group ref={emblemRef}>
        {/* Main sweeping diagonal piece in crisp matte obsidian titanium matching Image 6 */}
        <mesh geometry={mainGeo}>
          <meshPhysicalMaterial
            color="#0b131b"
            metalness={0.55}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive={activeProductAccent ?? '#223242'}
            emissiveIntensity={activeProductAccent ? 0.22 : 0.05}
            envMapIntensity={2.2}
          />
        </mesh>
        <lineSegments geometry={mainEdges}>
          <lineBasicMaterial
            color={activeProductAccent ?? '#ff6b00'}
            transparent
            opacity={0.42}
          />
        </lineSegments>

        {/* Separated bottom-right contoured wedge */}
        <mesh geometry={wedgeGeo}>
          <meshPhysicalMaterial
            color="#0b131b"
            metalness={0.55}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive={activeProductAccent ?? '#ff6b00'}
            emissiveIntensity={activeProductAccent ? 0.34 : 0.1}
            envMapIntensity={2.2}
          />
        </mesh>
        <lineSegments geometry={wedgeEdges}>
          <lineBasicMaterial
            color={activeProductAccent ?? '#ff6b00'}
            transparent
            opacity={0.58}
          />
        </lineSegments>
      </group>

      {/* 5 Orbiting ZENTRA product color beacons */}
      <group ref={orbitRingRef} rotation={[1.18, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[1.85, 0.015, 12, 120]} />
          <meshBasicMaterial color="#64748b" transparent opacity={0.35} />
        </mesh>
        {PRODUCT_DOT_COLORS.map((hex, i) => {
          const angle = (i / PRODUCT_DOT_COLORS.length) * Math.PI * 2
          const x = Math.cos(angle) * 1.85
          const y = Math.sin(angle) * 1.85
          const isMatch = activeProductAccent?.toLowerCase() === hex.toLowerCase()
          return (
            <group key={hex} position={[x, y, 0]}>
              <mesh scale={isMatch ? 1.85 : 1}>
                <sphereGeometry args={[0.075, 16, 16]} />
                <meshBasicMaterial color={hex} />
              </mesh>
              <sprite scale={isMatch ? [0.85, 0.85, 1] : [0.42, 0.42, 1]}>
                <spriteMaterial
                  map={glowTex}
                  color={hex}
                  transparent
                  opacity={isMatch ? 0.8 : 0.48}
                  blending={THREE.NormalBlending}
                  depthWrite={false}
                />
              </sprite>
            </group>
          )
        })}
      </group>
    </group>
  )
}
