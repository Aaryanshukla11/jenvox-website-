import React, { useEffect } from 'react'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type {
  BlogPostItem,
  SolutionItem,
  ZentraProductItem,
} from '../data/jenvoxData'
import { SolutionIcon, ZentraProductIcon } from './BrandMarks'

interface DetailModalsProps {
  solution: SolutionItem | null
  product: ZentraProductItem | null
  blogPost: BlogPostItem | null
  onClose: () => void
  onContactWithType: (projectType: string) => void
}

export const DetailModals: React.FC<DetailModalsProps> = ({
  solution,
  product,
  blogPost,
  onClose,
  onContactWithType,
}) => {
  const isOpen = Boolean(solution || product || blogPost)

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 backdrop-blur-md p-4 pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={
              product
                ? {
                    background: product.surfaceTint,
                    borderColor: product.borderTint,
                    boxShadow: `0 25px 70px -15px ${product.glowRgba}`,
                  }
                : undefined
            }
            className="glass-card relative w-full max-w-2xl rounded-2xl p-6 sm:p-8 max-h-[88vh] overflow-y-auto"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white/80 text-slate-600 hover:text-slate-950 hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {solution && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 pr-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-orange-50/70 shadow-sm">
                    <SolutionIcon
                      name={solution.iconName}
                      className="w-6 h-6 text-[#ea580c]"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-[#e05600]">
                      JENVOX Solution Architecture
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#0b131b]">
                      {solution.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#3f4e5e]">
                  {solution.fullDesc}
                </p>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Key Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {solution.deliverables.map((d) => (
                      <div
                        key={d}
                        className="flex items-start gap-2.5 rounded-xl border border-[#0b131b]/[0.08] bg-white/80 px-3.5 py-2.5 text-xs text-[#0b131b]"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#ff6b00] mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Core Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {solution.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-900/10 bg-white/85 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-slate-900/[0.08]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-glass rounded-xl px-4 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => onContactWithType(solution.projectType)}
                    className="btn-ice inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs cursor-pointer"
                  >
                    <span>Discuss This Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {product && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 pr-8">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border bg-white"
                    style={{
                      borderColor: product.borderTint,
                      boxShadow: `0 10px 28px -6px ${product.glowRgba}`,
                    }}
                  >
                    <ZentraProductIcon id={product.id} className="w-10 h-10" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                        ZENTRA · {product.category}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-semibold border bg-white/90"
                        style={{ color: product.accent, borderColor: product.borderTint }}
                      >
                        {product.status}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-[0.06em] text-slate-950 mt-0.5">
                      {product.name}
                    </h2>
                  </div>
                </div>

                <div className="text-base font-medium text-slate-800">
                  &ldquo;{product.tagline}&rdquo;
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {product.overview}
                </p>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Capabilities
                  </h3>
                  {product.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-900/[0.08] bg-white/80 px-4 py-3 text-sm text-slate-800"
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: product.accent }}
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-slate-900/[0.08]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-glass rounded-xl px-4 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => onContactWithType('ZENTRA Product Inquiry')}
                    className="btn-ice inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs cursor-pointer"
                  >
                    <span>Request Access / Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {blogPost && (
              <div className="space-y-5">
                <div className="pr-8">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 font-semibold border border-slate-900/10 bg-white"
                      style={{ color: blogPost.accent }}
                    >
                      {blogPost.tag}
                    </span>
                    <span>
                      {blogPost.date} · {blogPost.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold leading-snug text-slate-950">
                    {blogPost.title}
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 border-t border-slate-900/[0.08] pt-5">
                  {blogPost.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-slate-900/[0.08]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-glass rounded-xl px-4 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => onContactWithType('AI & Agentic Systems')}
                    className="btn-ice inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs cursor-pointer"
                  >
                    <span>Talk with Our Engineers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
