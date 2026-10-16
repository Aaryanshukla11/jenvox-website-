import * as THREE from 'three'

/** Generates a soft radial glow texture on an offscreen canvas (no external assets needed). */
export function createGlowTexture(
  innerColor = 'rgba(255, 255, 255, 1)',
  midColor = 'rgba(167, 139, 250, 0.45)',
  outerColor = 'rgba(139, 92, 246, 0)',
  size = 128
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const half = size / 2
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half)
  grad.addColorStop(0, innerColor)
  grad.addColorStop(0.28, midColor)
  grad.addColorStop(1, outerColor)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/** Creates a rounded rectangle THREE.Shape centered at (0, 0). */
export function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)

  shape.moveTo(x + r, y)
  shape.lineTo(x + width - r, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + r)
  shape.lineTo(x + width, y + height - r)
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  shape.lineTo(x + r, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  return shape
}

/** Generates a crisp frosted-porcelain glass label texture for the isometric Ecosystem slabs. */
export function createSlabLabelTexture(
  title: string,
  subtitle?: string,
  glowTint = 'rgba(255, 107, 0, 0.14)'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  // Clean frosted porcelain glass base
  const bg = ctx.createLinearGradient(0, 0, 512, 512)
  bg.addColorStop(0, '#ffffff')
  bg.addColorStop(0.55, '#faf9f6')
  bg.addColorStop(1, '#efece6')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, 512)

  // Subtle top corner warm orange tint
  const spec = ctx.createRadialGradient(130, 120, 10, 130, 120, 340)
  spec.addColorStop(0, glowTint)
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = spec
  ctx.fillRect(0, 0, 512, 512)

  // Crisp inner frame line
  ctx.strokeStyle = 'rgba(11, 19, 27, 0.14)'
  ctx.lineWidth = 3
  ctx.strokeRect(20, 20, 472, 472)

  // Engraved deep navy ink brand text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#0b131b'
  ctx.font = '700 54px "Plus Jakarta Sans", Inter, system-ui, sans-serif'
  const centerY = subtitle ? 236 : 256
  ctx.fillText(title, 256, centerY)

  if (subtitle) {
    ctx.fillStyle = '#e05600'
    ctx.font = '600 20px "Plus Jakarta Sans", Inter, system-ui, sans-serif'
    ctx.fillText(subtitle, 256, 294)
  }

  // Subtle 5-dot ZENTRA ecosystem color bar along bottom inner frame when ZENTRA slab
  if (title === 'ZENTRA') {
    const palette = ['#2575db', '#e85d24', '#318862', '#7868e6', '#e5ac39']
    palette.forEach((hex, idx) => {
      ctx.fillStyle = hex
      ctx.beginPath()
      ctx.arc(196 + idx * 30, 344, 6, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}
