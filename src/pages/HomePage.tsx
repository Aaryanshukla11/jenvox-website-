import React from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { HOME_METRICS, type PageId } from '../data/jenvoxData'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <section
      id="home"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl flex-col justify-between px-5 sm:px-8 pt-8 sm:pt-12 pb-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto">
        {/* Left Hero Copy */}
        <div className="lg:col-span-7 pointer-events-auto space-y-6">
          <div className="pill-badge">
            <span>AI</span>
            <span className="text-slate-400">·</span>
            <span>Software</span>
            <span className="text-slate-400">·</span>
            <span>Automation</span>
            <span className="text-slate-400">·</span>
            <span>Infrastructure</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0b131b]">
            Engineering
            <br />
            Intelligent Systems
            <br />
            <span className="font-medium text-[#223242]">for a </span>
            <span className="font-bold bg-gradient-to-r from-[#0b131b] via-[#223242] to-[#ff6b00] bg-clip-text text-transparent">
              Digital World
            </span>
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-[#3f4e5e]">
            JENVOX Internals LLP is a technology company building AI systems,
            software platforms, and automation solutions that solve real-world
            problems at scale.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="btn-ice inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm cursor-pointer"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="btn-glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium cursor-pointer"
            >
              <span>Our Brands</span>
            </button>
          </div>
        </div>

        {/* Right 3D JENVOX Emblem Slot tracked 1:1 by WebGL JenvoxStage */}
        <div
          data-scene-slot="home"
          className="lg:col-span-5 h-[260px] sm:h-[310px] lg:h-[370px] flex items-end justify-end pointer-events-none"
        >
          <div className="hidden sm:inline-flex rounded-full border border-slate-900/10 bg-white/75 px-3 py-1 text-[11px] font-medium text-slate-600 backdrop-blur-md shadow-sm">
            Interactive 3D · Drag or click emblem
          </div>
        </div>
      </div>

      {/* Planetary horizon crest anchor right above the 4 bottom stats */}
      <div className="relative mt-10">
        <div
          data-band-anchor="home-horizon"
          className="pointer-events-none absolute left-0 right-0 -top-6 h-2"
        />

        {/* Bottom 4 Metrics Strip */}
        <div className="pointer-events-auto pt-8 border-t border-[#0b131b]/[0.08]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#0b131b]/[0.08]">
            {HOME_METRICS.map((item) => (
              <div
                key={item.label}
                className="md:px-8 first:md:pl-0 last:md:pr-0 text-center md:text-left"
              >
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0b131b]">
                  {item.value}
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-medium text-[#4b5b6b]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4b5b6b] hover:text-[#e05600] transition-colors cursor-pointer"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#ff6b00]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
