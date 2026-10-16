import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createGlowTexture } from './sharedMaterials'

/** Subtle ambient spatial particle dust in JENVOX slate-navy & orange */
export const StarfieldAtmosphere: React.FC<{ accentColor?: string }> = ({
  accentColor = '#ff6b00',
}) => {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors, count } = useMemo(() => {
    const total = 340
    const pos = new Float32Array(total * 3)
    const col = new Float32Array(total * 3)
    const baseColor = new THREE.Color('#334556')
    const tintColor = new THREE.Color(accentColor)

    for (let i = 0; i < total; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453
      const seed2 = Math.sin(i * 78.233) * 43758.5453
      const seed3 = Math.sin(i * 45.164) * 43758.5453
      const rx = seed1 - Math.floor(seed1)
      const ry = seed2 - Math.floor(seed2)
      const rz = seed3 - Math.floor(seed3)

      pos[i * 3] = (rx - 0.5) * 26
      pos[i * 3 + 1] = (ry - 0.5) * 16
      pos[i * 3 + 2] = -3 - rz * 14

      const mixed = baseColor.clone().lerp(tintColor, (i % 5) * 0.22)
      col[i * 3] = mixed.r
      col[i * 3 + 1] = mixed.g
      col[i * 3 + 2] = mixed.b
    }

    return { positions: pos, colors: col, count: total }
  }, [accentColor])

  const spriteTex = useMemo(
    () =>
      createGlowTexture(
        'rgba(34,50,66,0.9)',
        'rgba(255,107,0,0.35)',
        'rgba(249,249,247,0)',
        64
      ),
    []
  )

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.012
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.28,
      0.04
    )
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      state.pointer.y * 0.18,
      0.04
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        map={spriteTex}
        vertexColors
        transparent
        opacity={0.42}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

/** Ethereal warm pearl-slate planetary horizon with crisp JENVOX orange-navy Fresnel rim arc */
export const PlanetaryHorizon: React.FC<{
  visible?: boolean
  accentColor?: string
  pulseStrength?: number
}> = ({ visible = true, accentColor = '#ff6b00', pulseStrength = 0 }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uRimColor: { value: new THREE.Color('#ff6b00') },
      uSecondaryColor: { value: new THREE.Color('#64748b') },
      uPulse: { value: 0 },
    }),
    []
  )

  const vertexShader = /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec3 vLocalPos;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vLocalPos = position;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPos.xyz;
      gl_Position = projectionMatrix * mvPos;
    }
  `

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform float uOpacity;
    uniform vec3 uRimColor;
    uniform vec3 uSecondaryColor;
    uniform float uPulse;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec3 vLocalPos;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
      float fresnel = pow(1.0 - ndotv, 4.0);
      float sharpHorizon = pow(1.0 - ndotv, 11.0);

      float wave = sin(vLocalPos.x * 0.8 + uTime * 0.4) * 0.5 + 0.5;
      vec3 pearlSurface = vec3(0.95, 0.94, 0.93);
      vec3 rimMix = mix(uSecondaryColor, uRimColor, 0.45 + 0.35 * wave);

      vec3 color = mix(pearlSurface, rimMix, fresnel * (0.68 + uPulse * 0.25))
        + vec3(1.0) * sharpHorizon * 0.42;

      float verticalFade = smoothstep(5.4, 9.6, vLocalPos.y);
      float alpha = uOpacity * verticalFade * clamp(fresnel * 1.15 + 0.35, 0.0, 0.92);
      gl_FragColor = vec4(color, alpha);
    }
  `

  useFrame((state, delta) => {
    const u = matRef.current?.uniforms
    if (u) {
      u.uTime.value += delta
      u.uOpacity.value = THREE.MathUtils.lerp(u.uOpacity.value, visible ? 1 : 0, 0.1)
      u.uRimColor.value.lerp(new THREE.Color(accentColor), 0.08)
      u.uPulse.value = THREE.MathUtils.lerp(u.uPulse.value, pulseStrength, 0.1)
    }

    if (meshRef.current) {
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        0.2 + state.pointer.x * 0.14,
        0.04
      )
    }
  })

  return (
    <mesh ref={meshRef} position={[0.2, -10.8, 0]}>
      <sphereGeometry args={[10.8, 96, 64]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}
