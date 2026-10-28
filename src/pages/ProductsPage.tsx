import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  ZENTRA_PRODUCTS,
  type PageId,
  type ZentraProductItem,
} from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'
import { ZentraProductIcon, ZentraWordmark } from '../components/BrandMarks'

interface ProductsPageProps {
  onNavigate: (page: PageId) => void
  onHoverProduct: (accent: string | null) => void
  onSelectProduct: (item: ZentraProductItem) => void
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onHoverProduct,
  onSelectProduct,
}) => {
  return (
    <section
      id="products"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-slate-900/[0.07]"
    >
      {/* Header Row + Tracked 3D Sculpted Z Emblem Slot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[260px]">
        <div className="lg:col-span-7 pointer-events-auto space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="pill-badge">ZENTRA</div>
            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="inline-flex items-center gap-1 rounded-full border border-slate-900/10 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 hover:text-slate-950 hover:border-slate-900/20 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Ecosystem Brands</span>
            </button>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-slate-950">
            ZENTRA Products
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-slate-600">
            A suite of powerful and easy-to-use products for creation, automation
            and productivity.
          </p>
        </div>

        {/* Right caption tucked beneath the interactive 3D Z Emblem */}
        <div
          data-scene-slot="products"
          className="lg:col-span-5 h-[240px] sm:h-[260px] lg:h-[290px] flex flex-col items-center justify-end pb-1 pointer-events-none"
        >
          <div className="flex flex-col items-center text-center select-none">
            <ZentraWordmark className="h-5 w-auto text-slate-950" />
            <div className="mt-2 text-[9.5px] font-semibold tracking-[0.28em] text-slate-500">
              BUILD A BRIGHTER TOMORROW
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Planetary Horizon Crest behind the ZENTRA product grid */}
      <div className="relative">
        <div
          data-band-anchor="products-horizon"
          className="pointer-events-none absolute left-0 right-0 top-6 h-2"
        />

        {/* 5 ZENTRA Horizontal Product Cards with Official Pastel Color-Theme Bases */}
        <div className="pointer-events-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {ZENTRA_PRODUCTS.map((product) => (
            <GlassCard
              key={product.id}
              surfaceTint={product.surfaceTint}
              borderTint={product.borderTint}
              accentGlow={product.glowRgba}
              onMouseEnter={() => onHoverProduct(product.accent)}
              onMouseLeave={() => onHoverProduct(null)}
              onClick={() => onSelectProduct(product)}
              className="px-6 py-6 flex items-center justify-between gap-4 cursor-pointer group hover:-translate-y-1"
            >
              <div className="flex items-center gap-5">
                <div
                  className="flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl border bg-white/95 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    borderColor: product.borderTint,
                    boxShadow: `0 8px 24px -6px ${product.glowRgba}`,
                  }}
                >
                  <ZentraProductIcon id={product.id} className="w-10 h-10" />
                </div>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.26em] uppercase"
                    style={{ color: product.accent }}
                  >
                    ZENTRA
                  </div>
                  <h2 className="text-lg font-bold tracking-[0.08em] text-slate-950 mt-0.5">
                    {product.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-600">{product.tagline}</p>
                </div>
              </div>

              <ArrowRight className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
