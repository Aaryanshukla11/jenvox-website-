import React from 'react'
import { ArrowRight } from 'lucide-react'
import { ABOUT_PILLARS, type PageId } from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'
import { PillarIcon } from '../components/BrandMarks'
import { AboutMountainCanvas } from '../components/three/AboutMountainCanvas'

interface AboutPageProps {
  onNavigate: (page: PageId) => void
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <section
      id="about"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-slate-900/[0.07]"
    >
      {/* Top Hero Row + Tracked 3D Cascading Glass Slabs Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[260px]">
        <div className="lg:col-span-7 pointer-events-auto space-y-5">
          <div className="pill-badge">About JENVOX</div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-slate-950">
            A Technology Company
            <br />
            Building for What&apos;s Next.
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-slate-600">
            JENVOX Internals LLP creates practical, scalable and intelligent
            technology solutions that empower businesses, individuals and
            organizations.
          </p>
        </div>

        <div
          data-scene-slot="about"
          className="lg:col-span-5 h-[220px] sm:h-[250px] lg:h-[280px] pointer-events-none"
        />
      </div>

      {/* 3 Pillars Row matching Image 02 */}
      <div className="pointer-events-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {ABOUT_PILLARS.map((pillar) => (
          <GlassCard key={pillar.id} className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/15 bg-orange-50/85">
                <PillarIcon name={pillar.iconName} className="w-6 h-6 text-[#e05600]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0b131b]">{pillar.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3f4e5e]">
                {pillar.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Bottom Feature Banner: 3D Mountain Peak + From Ideas to Impact */}
      <GlassCard className="pointer-events-auto mt-6 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7 relative min-h-[220px] sm:min-h-[250px]">
            <AboutMountainCanvas />
          </div>

          <div className="md:col-span-5 flex flex-col justify-center p-7 sm:p-10 bg-gradient-to-l from-[#faf9f6] via-[#faf9f6]/92 to-transparent">
            <h2 className="text-2xl sm:text-[28px] font-semibold leading-tight text-[#0b131b]">
              From Ideas to
              <br />
              Impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3f4e5e]">
              Research. Build. Deploy. Scale. A complete technology lifecycle under
              one roof.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('solutions')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e05600] hover:text-[#0b131b] transition-colors cursor-pointer"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
