import React, { useRef } from 'react'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  accentGlow?: string
  surfaceTint?: string
  borderTint?: string
}

/**
 * Interactive dark glassmorphic card with cursor-tracking border spotlight
 * and optional logo-matched color-theme surface & border base.
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  accentGlow,
  surfaceTint,
  borderTint,
  onMouseMove,
  style,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      ref.current.style.setProperty('--mouse-x', `${x}px`)
      ref.current.style.setProperty('--mouse-y', `${y}px`)
    }
    onMouseMove?.(e)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{
        ...(surfaceTint ? { background: surfaceTint } : {}),
        ...(borderTint ? { borderColor: borderTint } : {}),
        ...(accentGlow
          ? {
              boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.95), 0 20px 48px -18px ${accentGlow}`,
            }
          : {}),
        ...style,
      }}
      className={`glass-card rounded-2xl ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
