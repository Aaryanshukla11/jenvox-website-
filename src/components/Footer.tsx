import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { PageId } from '../data/jenvoxData'
import { JenvoxLogoMark } from './BrandMarks'

interface FooterProps {
  onNavigate: (page: PageId) => void
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-slate-900/[0.08] bg-white/75 backdrop-blur-md pb-20 pt-10 pointer-events-auto">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <JenvoxLogoMark className="w-8 h-6" />
          <div>
            <div className="text-sm font-bold tracking-[0.06em] text-[#0b131b]">
              JENVOX INTERNALS LLP
            </div>
            <p className="text-xs text-[#4b5b6b] mt-0.5">
              AI Systems · Software Platforms · Automation · ZENTRA Ecosystem
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
          {(
            [
              ['home', 'Home'],
              ['about', 'About'],
              ['solutions', 'Solutions'],
              ['brands', 'Brands'],
              ['products', 'ZENTRA'],
              ['blog', 'Blog'],
              ['contact', 'Contact'],
            ] as [PageId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="hover:text-slate-950 font-medium transition-colors cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e05600] hover:text-[#0b131b] transition-colors cursor-pointer"
        >
          <span>hello@jenvox.in</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  )
}
