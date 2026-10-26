import React from 'react'
import { ArrowRight } from 'lucide-react'
import { ZENTRA_PRODUCTS, type PageId, type ZentraProductItem } from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'
import {
  JenvoxLogoMark,
  ZentraLogoMark,
  ZentraProductIcon,
  ZentraWordmark,
} from '../components/BrandMarks'

interface BrandsPageProps {
  onNavigate: (page: PageId) => void
  onHoverBrand: (brand: 'jenvox' | 'zentra' | null) => void
  onHoverProduct: (accent: string | null) => void
  onSelectProduct: (item: ZentraProductItem) => void
}

export const BrandsPage: React.FC<BrandsPageProps> = ({
  onNavigate,
  onHoverBrand,
  onHoverProduct,
  onSelectProduct,
}) => {
  return (
    <section
      id="brands"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-slate-900/[0.07]"
    >
      {/* Header Row + Tracked 3D Stacked Isometric Ecosystem Layers Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[260px]">
        <div className="lg:col-span-7 pointer-events-auto space-y-5">
          <div className="pill-badge">Our Brands</div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-slate-950">
            The JENVOX
            <br />
            Technology Ecosystem
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-slate-600">
            A growing portfolio of brands and products, each built to solve a
            different set of real-world challenges.
          </p>
        </div>

        <div
          data-scene-slot="brands"
          className="lg:col-span-5 h-[220px] sm:h-[250px] lg:h-[280px] pointer-events-none"
        />
      </div>

      {/* 2 Parent & Product Brand Cards */}
      <div className="pointer-events-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        <GlassCard
          surfaceTint="linear-gradient(155deg, rgba(255, 241, 230, 0.92) 0%, rgba(255, 255, 255, 0.92) 70%)"
          borderTint="rgba(255, 107, 0, 0.28)"
          accentGlow="rgba(255, 107, 0, 0.18)"
          onMouseEnter={() => onHoverBrand('jenvox')}
          onMouseLeave={() => onHoverBrand(null)}
          onClick={() => onNavigate('about')}
          className="p-7 sm:p-8 flex flex-col justify-between min-h-[210px] cursor-pointer group hover:-translate-y-1"
        >
          <div>
            <div className="flex items-center gap-3.5 mb-5">
              <JenvoxLogoMark className="w-11 h-8" />
              <div>
                <div className="text-xl font-bold tracking-[0.09em] text-[#0b131b]">
                  JENVOX
                </div>
                <div className="text-[10px] font-semibold tracking-[0.26em] text-[#e05600]">
                  INTERNALS LLP
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#3f4e5e]">
              The parent company driving product innovation, custom solutions and
              technology services.
            </p>
          </div>
          <div className="mt-6 flex justify-end">
            <ArrowRight className="w-4 h-4 text-[#4b5b6b] group-hover:text-[#e05600] group-hover:translate-x-1 transition-all" />
          </div>
        </GlassCard>

        <GlassCard
          surfaceTint="linear-gradient(155deg, rgba(235, 239, 244, 0.9) 0%, rgba(255, 255, 255, 0.92) 70%)"
          borderTint="rgba(11, 19, 27, 0.16)"
          onMouseEnter={() => onHoverBrand('zentra')}
          onMouseLeave={() => onHoverBrand(null)}
          onClick={() => onNavigate('products')}
          className="p-7 sm:p-8 flex flex-col justify-between min-h-[210px] cursor-pointer group hover:-translate-y-1"
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <ZentraLogoMark className="w-11 h-9 shrink-0" />
              <div>
                <ZentraWordmark className="h-[19px] w-auto text-[#0b131b]" />
                <div className="mt-1.5 text-[9.5px] font-semibold tracking-[0.22em] text-[#4b5b6b]">
                  BUILD A BRIGHTER TOMORROW
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#3f4e5e]">
              Our product brand focused on intelligent, creative and productivity
              technology for everyone.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#e05600] group-hover:text-[#0b131b] transition-colors">
              Open ZENTRA Suite
            </span>
            <ArrowRight className="w-4 h-4 text-[#4b5b6b] group-hover:text-[#0b131b] group-hover:translate-x-1 transition-all" />
          </div>
        </GlassCard>
      </div>

      {/* ZENTRA Products Bottom Strip with Pastel Color-Theme Bases */}
      <div className="pointer-events-auto mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#0b131b]">ZENTRA Products</h2>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#e05600] hover:text-[#0b131b] transition-colors cursor-pointer"
          >
            <span>Explore full suite</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {ZENTRA_PRODUCTS.map((prod) => (
            <GlassCard
              key={prod.id}
              surfaceTint={prod.surfaceTint}
              borderTint={prod.borderTint}
              accentGlow={prod.glowRgba}
              onMouseEnter={() => onHoverProduct(prod.accent)}
              onMouseLeave={() => onHoverProduct(null)}
              onClick={() => onSelectProduct(prod)}
              className="py-6 px-4 flex flex-col items-center justify-center gap-3 cursor-pointer group hover:-translate-y-1"
            >
              <div
                className="flex h-13 w-13 items-center justify-center rounded-2xl border bg-white/95 transition-transform duration-300 group-hover:scale-110"
                style={{
                  borderColor: prod.borderTint,
                  boxShadow: `0 6px 20px -6px ${prod.glowRgba}`,
                }}
              >
                <ZentraProductIcon id={prod.id} className="w-9 h-9" />
              </div>
              <div className="text-center">
                <div
                  className="text-[9px] font-bold tracking-[0.24em]"
                  style={{ color: prod.accent }}
                >
                  ZENTRA
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-slate-950">
                  {prod.name}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
