import React from 'react'
import {
  Code2,
  Box,
  Database,
  Zap,
  Cloud,
  BarChart3,
  Eye,
  Target,
  Layers,
} from 'lucide-react'

/** Official 3-piece folded JENVOX J mark matching the uploaded brand logo */
export const JenvoxLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-8 h-7',
}) => (
  <svg
    viewBox="0 0 100 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="jenvoxOrangeGrad" x1="29" y1="3" x2="96" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ff6600" />
        <stop offset="100%" stopColor="#ff851b" />
      </linearGradient>
      <linearGradient id="jenvoxStemGrad" x1="6" y1="74" x2="91" y2="14" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f1822" />
        <stop offset="48%" stopColor="#263747" />
        <stop offset="100%" stopColor="#121e28" />
      </linearGradient>
    </defs>
    {/* Bottom-left deep charcoal-navy wing */}
    <path
      d="M5.5 73.5L19.5 55.5C21.2 53.1 24.4 51.5 28.5 51.5H51.5C41.0 68.0 21.0 73.5 5.5 73.5Z"
      fill="#0b131b"
    />
    {/* Middle sweeping slate-navy stem */}
    <path
      d="M90.5 13.5L69.5 49.0C56.0 71.5 34.0 73.5 6.0 73.5C27.5 68.5 39.0 52.0 52.5 33.5C59.0 24.5 65.5 23.8 72.5 23.2C80.0 22.4 85.8 19.0 90.5 13.5Z"
      fill="url(#jenvoxStemGrad)"
    />
    {/* Top vibrant orange wing */}
    <path
      d="M29 36.5L49.5 9.5C52.8 5.2 57.0 3.2 62.5 3.2H95.5C90.5 13.5 84.5 20.5 77.5 24.5C70.5 28.4 50.0 29.8 29 36.5Z"
      fill="url(#jenvoxOrangeGrad)"
    />
  </svg>
)

/** Authentic two-piece sculpted ZENTRA Z mark matching the uploaded brand logo */
export const ZentraLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-10 h-9',
}) => (
  <svg
    viewBox="0 0 64 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="zentraLogoGrad" x1="6" y1="6" x2="58" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0b0d17" />
        <stop offset="65%" stopColor="#171b2b" />
        <stop offset="100%" stopColor="#313954" />
      </linearGradient>
    </defs>
    {/* Top bar curving down into the sweeping diagonal stem */}
    <path
      d="M5.5 7.5H57.5C58.8 7.5 59.4 9.0 58.4 9.9L19.4 44.5H5.2C4.0 44.5 3.4 43.0 4.3 42.1L35.4 14.5H13.5C9.4 14.5 6.4 11.7 5.5 7.5Z"
      fill="url(#zentraLogoGrad)"
    />
    {/* Separated bottom-right contoured wedge */}
    <path
      d="M32.4 36.2H47.6C51.4 36.2 54.4 39.2 55.3 43.3C55.5 44.0 54.9 44.5 54.2 44.5H24.6C23.5 44.5 23.0 43.1 23.8 42.3L29.2 37.5C30.1 36.6 31.2 36.2 32.4 36.2Z"
      fill="url(#zentraLogoGrad)"
    />
  </svg>
)

/** Stylized ZENTRA wordmark matching the custom R & chevron A letterforms */
export const ZentraWordmark: React.FC<{ className?: string }> = ({
  className = 'h-6 w-auto',
}) => (
  <svg
    viewBox="0 0 286 38"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="ZENTRA"
  >
    {/* Z */}
    <path
      d="M4 5H30L10.5 31H30.5V34.5H3.5L23 8.5H4V5Z"
      fill="currentColor"
    />
    {/* E */}
    <path
      d="M52 5H76V8.5H55.8V17.6H73.5V21.1H55.8V31H76V34.5H52V5Z"
      fill="currentColor"
    />
    {/* N */}
    <path
      d="M98 34.5V5H101.8L122 28.4V5H125.8V34.5H122L101.8 11.1V34.5H98Z"
      fill="currentColor"
    />
    {/* T */}
    <path
      d="M148 5H176V8.5H163.9V34.5H160.1V8.5H148V5Z"
      fill="currentColor"
    />
    {/* Stylized R with signature open leg gap */}
    <path
      d="M198 34.5V5H211.5C217.8 5 222 8.7 222 14.3C222 19.3 218.6 22.8 213.2 23.5L223 34.5H218.2L208.5 23.6H201.8V34.5H198ZM201.8 20.1H211.1C215.5 20.1 218.1 17.8 218.1 14.3C218.1 10.8 215.5 8.5 211.1 8.5H201.8V20.1Z"
      fill="currentColor"
    />
    {/* Stylized chevron A (no crossbar) */}
    <path
      d="M243 34.5L257.2 5H261.2L275.4 34.5H271.2L259.2 9.4L247.2 34.5H243Z"
      fill="currentColor"
    />
  </svg>
)

/** Individual product marks faithfully matching the 5 uploaded ZENTRA product logos */
export const ZentraProductIcon: React.FC<{
  id: 'orbit' | 'forge' | 'canvas' | 'flow' | 'works'
  className?: string
}> = ({ id, className = 'w-9 h-9' }) => {
  switch (id) {
    case 'orbit':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="orbitRingGrad" x1="8" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#163d7a" />
              <stop offset="55%" stopColor="#1e53a4" />
              <stop offset="100%" stopColor="#256bd1" />
            </linearGradient>
          </defs>
          {/* Main cobalt ring segment with clean diagonal bottom-left slice */}
          <path
            d="M27.4 10.6C21.2 9.0 14.6 11.6 11.4 17.1C8.3 22.4 9.2 29.1 13.5 33.4C14.7 34.6 16.0 35.5 17.5 36.2"
            stroke="url(#orbitRingGrad)"
            strokeWidth="4.5"
            strokeLinecap="butt"
          />
          <path
            d="M21.0 37.4C27.2 38.6 33.6 35.4 36.6 29.7C38.4 26.2 38.6 22.1 37.3 18.6"
            stroke="url(#orbitRingGrad)"
            strokeWidth="4.5"
            strokeLinecap="butt"
          />
          {/* Top-right vibrant azure satellite orb */}
          <circle cx="34.2" cy="13.2" r="4.1" fill="#2575db" />
        </svg>
      )
    case 'forge':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="forgeTopGrad" x1="14" y1="6" x2="38" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e85a22" />
              <stop offset="100%" stopColor="#f06c32" />
            </linearGradient>
            <linearGradient id="forgeBotGrad" x1="14" y1="18" x2="30" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d14615" />
              <stop offset="50%" stopColor="#e85d24" />
              <stop offset="100%" stopColor="#c43e10" />
            </linearGradient>
          </defs>
          {/* Upper angled ribbon blade */}
          <path
            d="M14.5 15.8L35.2 4.6C35.9 4.2 36.8 4.7 36.8 5.5V10.6C36.8 11.3 36.4 11.9 35.8 12.2L15.8 22.9C15.0 23.3 14.0 22.7 14.0 21.8V16.8C14.0 16.4 14.2 16.0 14.5 15.8Z"
            fill="url(#forgeTopGrad)"
          />
          {/* Lower folded F stem + crossbar */}
          <path
            d="M14.5 26.2L28.7 18.5C29.4 18.1 30.3 18.6 30.3 19.4V24.6C30.3 25.3 29.9 25.9 29.3 26.2L20.6 30.9V41.8C20.6 42.6 19.7 43.1 19.0 42.7L14.6 40.3C14.2 40.1 14.0 39.7 14.0 39.2V27.2C14.0 26.8 14.2 26.4 14.5 26.2Z"
            fill="url(#forgeBotGrad)"
          />
        </svg>
      )
    case 'canvas':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvasGrad" x1="9" y1="7" x2="39" y2="41" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#35946a" />
              <stop offset="100%" stopColor="#267351" />
            </linearGradient>
          </defs>
          {/* Left curved leaf-ribbon tapering into the bottom-left split */}
          <path
            d="M39 7.5H23.5C15.4 7.5 9 13.9 9 22V40.5C12.3 39.8 14.6 36.9 14.6 33.4V22C14.6 17.0 18.6 13.1 23.5 13.1H33.4V24.5C33.4 29.9 29.0 34.4 23.5 34.4H17.2C16.2 37.1 14.5 39.2 12.2 40.5H23.5C32.1 40.5 39 33.6 39 25V7.5Z"
            fill="url(#canvasGrad)"
          />
        </svg>
      )
    case 'flow':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="flowLeftGrad" x1="10" y1="6" x2="22" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#463b96" />
              <stop offset="100%" stopColor="#5649ad" />
            </linearGradient>
            <linearGradient id="flowTopGrad" x1="18" y1="8" x2="39" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6858cb" />
              <stop offset="100%" stopColor="#8f7ee9" />
            </linearGradient>
            <linearGradient id="flowBotGrad" x1="12" y1="24" x2="38" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4d3fa3" />
              <stop offset="100%" stopColor="#6353c4" />
            </linearGradient>
          </defs>
          {/* Left vertical ribbon curving into top-left rounded vertex */}
          <path
            d="M11 11.8C11 7.2 15.9 4.4 19.9 6.6L22.5 8.1V15.4L18.4 13.1V29.0C15.9 31.2 13.4 33.6 11 36.1V11.8Z"
            fill="url(#flowLeftGrad)"
          />
          {/* Upper-right lighter lavender-violet folded ribbon */}
          <path
            d="M19.9 6.6L36.2 16.2C39.8 18.3 40.2 23.0 37.4 25.8C36.6 24.4 34.9 22.8 32.0 21.1L18.4 13.1V9.2C18.4 8.0 19.0 7.1 19.9 6.6Z"
            fill="url(#flowTopGrad)"
          />
          {/* Bottom-right folded ribbon separated by crisp diagonal slit at bottom-left */}
          <path
            d="M36.2 27.8L19.9 37.4C16.8 39.2 13.2 38.4 11.5 36.6C14.1 34.0 16.8 31.6 19.4 29.6L32.1 22.1C35.2 20.3 39.5 22.8 37.8 26.2C37.4 26.9 36.9 27.4 36.2 27.8Z"
            fill="url(#flowBotGrad)"
          />
        </svg>
      )
    case 'works':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="worksGoldGrad" x1="8" y1="6" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ecc04d" />
              <stop offset="60%" stopColor="#e5ac39" />
              <stop offset="100%" stopColor="#d49522" />
            </linearGradient>
          </defs>
          {/* Top rounded isometric diamond */}
          <path
            d="M21.9 7.1C23.2 6.3 24.8 6.3 26.1 7.1L38.9 14.5C40.4 15.4 40.4 17.5 38.9 18.4L26.1 25.8C24.8 26.5 23.2 26.5 21.9 25.8L9.1 18.4C7.6 17.5 7.6 15.4 9.1 14.5L21.9 7.1Z"
            fill="url(#worksGoldGrad)"
          />
          {/* Bottom cradled golden chevron layer */}
          <path
            d="M8.8 24.5C9.7 23.9 10.9 23.9 11.8 24.5L22.5 30.7C23.4 31.2 24.6 31.2 25.5 30.7L36.2 24.5C37.1 23.9 38.3 23.9 39.2 24.5C40.5 25.3 40.5 27.2 39.2 28.0L26.2 35.6C24.8 36.4 23.2 36.4 21.8 35.6L8.8 28.0C7.5 27.2 7.5 25.3 8.8 24.5Z"
            fill="url(#worksGoldGrad)"
          />
        </svg>
      )
  }
}

export const PillarIcon: React.FC<{
  name: 'eye' | 'target' | 'layers'
  className?: string
}> = ({ name, className = 'w-6 h-6 text-slate-800' }) => {
  if (name === 'eye') return <Eye className={className} strokeWidth={1.6} />
  if (name === 'target') return <Target className={className} strokeWidth={1.6} />
  return <Layers className={className} strokeWidth={1.6} />
}

export const SolutionIcon: React.FC<{
  name: 'code' | 'box' | 'database' | 'zap' | 'cloud' | 'chart'
  className?: string
}> = ({ name, className = 'w-6 h-6 text-slate-800' }) => {
  switch (name) {
    case 'code':
      return <Code2 className={className} strokeWidth={1.6} />
    case 'box':
      return <Box className={className} strokeWidth={1.6} />
    case 'database':
      return <Database className={className} strokeWidth={1.6} />
    case 'zap':
      return <Zap className={className} strokeWidth={1.6} />
    case 'cloud':
      return <Cloud className={className} strokeWidth={1.6} />
    case 'chart':
      return <BarChart3 className={className} strokeWidth={1.6} />
  }
}

export const SocialLinkedInIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
)

export const SocialGithubIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.61 8.84 21.97C9.34 22.06 9.52 21.75 9.52 21.48C9.52 21.24 9.51 20.44 9.51 19.6C7 20.06 6.35 18.97 6.15 18.4C6.04 18.11 5.55 17.22 5.12 16.98C4.77 16.79 4.27 16.32 5.11 16.31C5.9 16.3 6.47 17.05 6.66 17.36C7.57 18.93 9.02 18.49 9.6 18.22C9.69 17.55 9.95 17.1 10.24 16.84C8.02 16.58 5.69 15.7 5.69 11.78C5.69 10.67 6.08 9.75 6.71 9.04C6.61 8.78 6.26 7.73 6.81 6.32C6.81 6.32 7.65 6.05 9.56 7.37C10.36 7.14 11.21 7.03 12.06 7.03C12.91 7.03 13.76 7.14 14.56 7.37C16.47 6.04 17.31 6.32 17.31 6.32C17.86 7.73 17.51 8.78 17.41 9.04C18.04 9.75 18.43 10.66 18.43 11.78C18.43 15.71 16.09 16.58 13.87 16.84C14.24 17.17 14.56 17.8 14.56 18.78C14.56 20.18 14.55 21.14 14.55 21.48C14.55 21.75 14.73 22.07 15.24 21.97C19.2 20.61 22.07 16.77 22.07 12.25C22.07 6.59 17.52 2 12 2Z" />
  </svg>
)

export const SocialYoutubeIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
  </svg>
)
