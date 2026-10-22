import React, { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import type { PageId } from '../../data/jenvoxData'
import { PlanetaryHorizon, StarfieldAtmosphere } from './AtmosphericBackdrop'
import { SceneHomePrism } from './SceneHomePrism'
import { SceneAboutSlabs } from './SceneAboutSlabs'
import { SceneSolutionsCubes } from './SceneSolutionsCubes'
import { SceneBrandsLayers } from './SceneBrandsLayers'
import { SceneZentraEmblem } from './SceneZentraEmblem'
import { SceneBlogNexus } from './SceneBlogNexus'
import { SceneContactTerrain } from './SceneContactTerrain'

interface JenvoxStageProps {
  activeSection: PageId
  hoveredSolutionIdx: number | null
  hoveredBrand: 'jenvox' | 'zentra' | null
  hoveredProductAccent: string | null
}

/**
 * Locks a 3D hero sculpture directly to its corresponding DOM slot element
 * (`[data-scene-slot="<id>"]`) in 1:1 pixel sync during continuous page scrolling.
 */
const DomSlotTracker: React.FC<{
  slotName: string
  children: (visible: boolean) => React.ReactNode
}> = ({ slotName, children }) => {
  const groupRef = useRef<THREE.Group>(null)
  const elRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(true)
  const { camera, viewport } = useThree()

  useFrame(() => {
    if (!elRef.current || !elRef.current.isConnected) {
      elRef.current = document.querySelector(`[data-scene-slot="${slotName}"]`)
    }
    const el = elRef.current
    if (!el || !groupRef.current) return

    const rect = el.getBoundingClientRect()
    const winW = Math.max(320, window.innerWidth)
    const winH = Math.max(480, window.innerHeight)

    const inRange = rect.bottom > -winH * 0.4 && rect.top < winH * 1.4
    if (inRange !== visible) {
      setVisible(inRange)
    }
    if (!inRange) {
      groupRef.current.visible = false
      return
    }

    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.5

    const wx = (cx / winW - 0.5) * viewport.width
    const wy = camera.position.y - (cy / winH - 0.5) * viewport.height

    const targetScale = Math.min(1.06, Math.max(0.64, rect.width / 435))
    groupRef.current.position.set(wx, wy, 0)
    groupRef.current.scale.setScalar(targetScale)
    groupRef.current.visible = true
  })

  return <group ref={groupRef}>{children(visible)}</group>
}

/**
 * Locks full-width atmospheric horizons & wave terrains cleanly to their
 * section's DOM anchor element (`[data-band-anchor="<id>"]`) at a given Z depth.
 */
const DomBandTracker: React.FC<{
  anchorName: string
  depthZ: number
  children: (visible: boolean) => React.ReactNode
}> = ({ anchorName, depthZ, children }) => {
  const groupRef = useRef<THREE.Group>(null)
  const elRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const { camera } = useThree()

  useFrame(() => {
    if (!elRef.current || !elRef.current.isConnected) {
      elRef.current = document.querySelector(`[data-band-anchor="${anchorName}"]`)
    }
    const el = elRef.current
    if (!el || !groupRef.current) return

    const rect = el.getBoundingClientRect()
    const winH = Math.max(480, window.innerHeight)
    const inRange = rect.bottom > -winH * 0.7 && rect.top < winH * 1.7
    if (inRange !== visible) {
      setVisible(inRange)
    }
    if (!inRange) {
      groupRef.current.visible = false
      return
    }

    const perspCam = camera as THREE.PerspectiveCamera
    const dist = perspCam.position.z - depthZ
    const worldH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(perspCam.fov) * 0.5)
    const cy = rect.top + rect.height * 0.5
    const wy = perspCam.position.y - (cy / winH - 0.5) * worldH

    groupRef.current.position.set(0, wy, depthZ)
    groupRef.current.visible = true
  })

  return <group ref={groupRef}>{children(visible)}</group>
}

/**
 * Persistent full-viewport WebGL 3D Stage synchronized 1:1 with continuous page scroll.
 */
export const JenvoxStage: React.FC<JenvoxStageProps> = ({
  activeSection,
  hoveredSolutionIdx,
  hoveredBrand,
  hoveredProductAccent,
}) => {
  const [pulse, setPulse] = useState(0)

  const starAccent = useMemo(() => {
    if (hoveredProductAccent) return hoveredProductAccent
    if (activeSection === 'products') return '#223242'
    return '#ff6b00'
  }, [activeSection, hoveredProductAccent])

  const triggerPulse = () => {
    setPulse(1)
    window.setTimeout(() => setPulse(0), 320)
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0.25, 7.6], fov: 44 }}
        dpr={[1, 1.85]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#f9f9f7']} />
        <fog attach="fog" args={['#f9f9f7', 13, 28]} />

        {/* Daylight JENVOX studio HDR reflection rig (warm orange + slate navy) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3.4}
              color="#ffffff"
              position={[0, 5, 3]}
              scale={[11, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffd6b8"
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[8, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.1}
              color="#dbe3ec"
              position={[6, 2, -2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.7}
              color="#fff5ed"
              position={[0, -4, 2]}
              scale={[6, 6, 1]}
            />
          </group>
        </Environment>

        {/* Key, rim & ambient lighting */}
        <ambientLight intensity={0.78} color="#ffffff" />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, -2, 3]} intensity={1.25} color="#ff7a1a" />

        <StarfieldAtmosphere accentColor={starAccent} />

        {/* 01. Home Horizon + JENVOX Emblem */}
        <DomBandTracker anchorName="home-horizon" depthZ={-4.5}>
          {(vis) => (
            <PlanetaryHorizon
              visible={vis}
              accentColor="#ff6b00"
              pulseStrength={pulse}
            />
          )}
        </DomBandTracker>
        <DomSlotTracker slotName="home">
          {(vis) => <SceneHomePrism active={vis} onPulse={triggerPulse} />}
        </DomSlotTracker>

        {/* 02. About Cascading Glass Slabs */}
        <DomSlotTracker slotName="about">
          {(vis) => <SceneAboutSlabs active={vis} />}
        </DomSlotTracker>

        {/* 03. Solutions Violet Cube Cluster */}
        <DomSlotTracker slotName="solutions">
          {(vis) => (
            <SceneSolutionsCubes
              active={vis}
              hoveredCardIndex={hoveredSolutionIdx}
            />
          )}
        </DomSlotTracker>

        {/* 04. Brands Isometric Ecosystem Stack */}
        <DomSlotTracker slotName="brands">
          {(vis) => (
            <SceneBrandsLayers active={vis} hoveredBrand={hoveredBrand} />
          )}
        </DomSlotTracker>

        {/* 05. ZENTRA Horizon + Sculpted Z Emblem */}
        <DomBandTracker anchorName="products-horizon" depthZ={-4.5}>
          {(vis) => (
            <PlanetaryHorizon
              visible={vis}
              accentColor={hoveredProductAccent ?? '#ff6b00'}
            />
          )}
        </DomBandTracker>
        <DomSlotTracker slotName="products">
          {(vis) => (
            <SceneZentraEmblem
              active={vis}
              activeProductAccent={hoveredProductAccent}
            />
          )}
        </DomSlotTracker>

        {/* Blog Gyroscope Core */}
        <DomSlotTracker slotName="blog">
          {(vis) => <SceneBlogNexus active={vis} />}
        </DomSlotTracker>

        {/* 06. Contact Particle Dot-Wave Terrain */}
        <DomBandTracker anchorName="contact-terrain" depthZ={-1.6}>
          {(vis) => <SceneContactTerrain active={vis} />}
        </DomBandTracker>
      </Canvas>

      {/* Subtle cosmic radial vignette overlay reactive to active product color theme */}
      <div
        className="pointer-events-none absolute inset-0 cosmic-vignette transition-colors duration-500"
        style={
          hoveredProductAccent
            ? {
                background: `radial-gradient(ellipse 65% 52% at 72% 38%, ${hoveredProductAccent}26, transparent 70%), radial-gradient(ellipse 50% 45% at 15% 22%, ${hoveredProductAccent}14, transparent 65%)`,
              }
            : undefined
        }
      />
    </div>
  )
}
