import React from 'react'
import { ArrowRight } from 'lucide-react'
import { SOLUTIONS_LIST, type SolutionItem } from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'
import { SolutionIcon } from '../components/BrandMarks'

interface SolutionsPageProps {
  onHoverSolution: (index: number | null) => void
  onSelectSolution: (item: SolutionItem) => void
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onHoverSolution,
  onSelectSolution,
}) => {
  return (
    <section
      id="solutions"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-slate-900/[0.07]"
    >
      {/* Header Row + Tracked 3D Purple Cube Cluster Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[260px]">
        <div className="lg:col-span-7 pointer-events-auto space-y-5">
          <div className="pill-badge">Our Solutions</div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-slate-950">
            Technology Solutions
            <br />
            for Real-World Impact.
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-slate-600">
            From custom software to AI platforms, we help businesses build,
            automate and scale with the right technology.
          </p>
        </div>

        <div
          data-scene-slot="solutions"
          className="lg:col-span-5 h-[220px] sm:h-[250px] lg:h-[280px] flex items-end justify-end pointer-events-none"
        >
          <div className="hidden sm:inline-flex rounded-full border border-slate-900/10 bg-white/75 px-3 py-1 text-[11px] font-medium text-slate-600 backdrop-blur-md shadow-sm">
            Hover cards or drag 3D cluster
          </div>
        </div>
      </div>

      {/* 3x2 Solutions Cards Grid matching Image 03 */}
      <div className="pointer-events-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SOLUTIONS_LIST.map((solution, idx) => (
          <GlassCard
            key={solution.id}
            onMouseEnter={() => onHoverSolution(idx)}
            onMouseLeave={() => onHoverSolution(null)}
            onClick={() => onSelectSolution(solution)}
            className="p-6 sm:p-7 flex flex-col justify-between min-h-[205px] cursor-pointer group hover:-translate-y-1"
          >
            <div>
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-orange-50/75 group-hover:border-orange-400/50 transition-colors">
                <SolutionIcon
                  name={solution.iconName}
                  className="w-5 h-5 text-[#0b131b] group-hover:text-[#e05600] transition-colors"
                />
              </div>
              <h2 className="text-[17px] font-semibold text-[#0b131b]">
                {solution.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3f4e5e]">
                {solution.shortDesc}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#4b5b6b] group-hover:text-[#e05600] transition-colors">
                View architecture
              </span>
              <ArrowRight className="w-4 h-4 text-[#4b5b6b] group-hover:text-[#0b131b] group-hover:translate-x-1 transition-all" />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
