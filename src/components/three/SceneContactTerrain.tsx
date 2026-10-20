import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * 06. Contact Page 3D Wave Terrain:
 * Sweeping animated particle dot-wave mesh across the lower viewport with
 * multi-peak topological hills and cursor-reactive wave ripples.
 */
export const SceneContactTerrain: React.FC<{ active: boolean }> = ({ active }) => {
  const pointsRef = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const { positions, count } = useMemo(() => {
    const cols = 136
    const rows = 68
    const total = cols * rows
    const pos = new Float32Array(total * 3)
    let idx = 0

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = (c / (cols - 1) - 0.5) * 19.5
        const v = (r / (rows - 1) - 0.5) * 9.5
        pos[idx * 3] = u
        pos[idx * 3 + 1] = 0
        pos[idx * 3 + 2] = v
        idx++
      }
    }
    return { positions: pos, count: total }
  }, [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  )

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform vec2 uPointer;
    varying float vHeight;
    varying float vDepth;

    void main() {
      vec3 p = position;

      // Sculpted sweeping terrain hills matching Contact design
      float h1 = sin(p.x * 0.52 + uTime * 0.45) * cos(p.z * 0.48 - uTime * 0.32) * 0.72;
      float h2 = sin(p.x * 1.15 - p.z * 0.85 + uTime * 0.65) * 0.28;
      float peakLeft = exp(-pow((p.x + 4.4) * 0.42, 2.0) - pow((p.z + 0.6) * 0.55, 2.0)) * 1.35;
      float peakCenter = exp(-pow((p.x - 0.3) * 0.38, 2.0) - pow((p.z - 0.8) * 0.55, 2.0)) * 1.48;
      float peakRight = exp(-pow((p.x - 4.8) * 0.4, 2.0) - pow((p.z + 0.4) * 0.55, 2.0)) * 1.25;

      // Cursor interactive gravitational ripple
      vec2 mouseWorld = vec2(uPointer.x * 6.5, -uPointer.y * 2.5);
      float dMouse = length(p.xz - mouseWorld);
      float ripple = sin(dMouse * 2.4 - uTime * 3.8) * exp(-dMouse * 0.38) * 0.45;

      p.y += h1 + h2 + peakLeft + peakCenter + peakRight + ripple;
      vHeight = p.y;

      vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
      vDepth = -mvPos.z;
      gl_PointSize = clamp(24.0 / max(1.0, -mvPos.z), 1.4, 4.4);
      gl_Position = projectionMatrix * mvPos;
    }
  `

  const fragmentShader = /* glsl */ `
    uniform float uOpacity;
    varying float vHeight;
    varying float vDepth;

    void main() {
      vec2 cxy = 2.0 * gl_PointCoord - 1.0;
      float r = dot(cxy, cxy);
      if (r > 1.0) discard;

      float soft = 1.0 - smoothstep(0.1, 1.0, r);
      float crest = clamp((vHeight + 0.4) * 0.45, 0.0, 1.0);

      vec3 valleyCol = vec3(0.16, 0.24, 0.32);
      vec3 ridgeCol = vec3(1.0, 0.42, 0.0);
      vec3 col = mix(valleyCol, ridgeCol, crest);

      float depthFade = clamp(1.0 - (vDepth - 4.0) / 14.0, 0.15, 1.0);
      float alpha = soft * uOpacity * depthFade * (0.45 + crest * 0.5);

      gl_FragColor = vec4(col, alpha);
    }
  `

  useFrame((state, delta) => {
    const u = matRef.current?.uniforms
    if (!u) return
    u.uTime.value += delta
    u.uOpacity.value = THREE.MathUtils.lerp(u.uOpacity.value, active ? 1 : 0, 0.12)
    u.uPointer.value.lerp(state.pointer, 0.08)

    if (pointsRef.current) {
      pointsRef.current.visible = u.uOpacity.value > 0.01
    }
  })

  return (
    <points ref={pointsRef} position={[0, -0.3, 0]} rotation={[0.16, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}
