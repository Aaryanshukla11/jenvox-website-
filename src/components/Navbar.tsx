import React, { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import type { PageId } from '../data/jenvoxData'
import { JenvoxLogoMark } from './BrandMarks'

interface NavbarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [productsMenuOpen, setProductsMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (page: PageId) => {
    onNavigate(page)
    setProductsMenuOpen(false)
    setMobileOpen(false)
  }

  const isProductsActive = currentPage === 'brands' || currentPage === 'products'

  return (
    <header className="sticky top-0 z-40 w-full pointer-events-auto">
      <div className="absolute inset-0 bg-[#f9f9f7]/82 backdrop-blur-xl border-b border-[#0b131b]/[0.08]" />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 py-4">
        {/* Left Brand Mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <JenvoxLogoMark className="w-9 h-7 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <div className="text-[17px] font-bold tracking-[0.06em] text-[#0b131b]">
              JENVOX
            </div>
            <div className="mt-0.5 text-[9px] font-semibold tracking-[0.22em] text-[#4b5b6b]">
              INTERNALS LLP
            </div>
          </div>
        </button>

        {/* Center Desktop Links */}
        <nav className="hidden md:flex items-center gap-1.5 text-[13.5px] font-medium">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentPage === 'home'
                ? 'nav-pill-active text-slate-950 font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentPage === 'about'
                ? 'nav-pill-active text-slate-950 font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]'
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleNav('solutions')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentPage === 'solutions'
                ? 'nav-pill-active text-slate-950 font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]'
            }`}
          >
            Solutions
          </button>

          {/* Products with Ecosystem / ZENTRA dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNav(currentPage === 'products' ? 'brands' : 'products')}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                isProductsActive
                  ? 'nav-pill-active text-slate-950 font-semibold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                  productsMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="glass-card rounded-xl p-1.5 shadow-xl">
                  <button
                    type="button"
                    onClick={() => handleNav('brands')}
                    className={`w-full text-left rounded-lg px-3 py-2.5 transition-colors cursor-pointer ${
                      currentPage === 'brands'
                        ? 'bg-orange-50 text-[#0b131b]'
                        : 'text-slate-700 hover:bg-orange-50/60 hover:text-[#0b131b]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#0b131b]">Our Brands</div>
                    <div className="text-[11px] text-slate-500">
                      JENVOX Technology Ecosystem
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('products')}
                    className={`mt-1 w-full text-left rounded-lg px-3 py-2.5 transition-colors cursor-pointer ${
                      currentPage === 'products'
                        ? 'bg-orange-50 text-[#0b131b]'
                        : 'text-slate-700 hover:bg-orange-50/60 hover:text-[#0b131b]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#0b131b]">ZENTRA Products</div>
                    <div className="text-[11px] text-slate-500">
                      ORBIT · FORGE · CANVAS · FLOW · WORKS
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('blog')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentPage === 'blog'
                ? 'nav-pill-active text-slate-950 font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04]'
            }`}
          >
            Blog
          </button>
        </nav>

        {/* Right Contact Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[13.5px] font-medium transition-all cursor-pointer ${
              currentPage === 'contact'
                ? 'btn-ice text-white'
                : 'btn-glass text-slate-900'
            }`}
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-900/10 bg-white/80 p-2 text-slate-800 hover:bg-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden relative border-b border-slate-900/10 bg-white/95 backdrop-blur-xl px-5 py-4 space-y-1.5">
          {(
            [
              ['home', 'Home'],
              ['about', 'About'],
              ['solutions', 'Solutions'],
              ['brands', 'Our Brands (Ecosystem)'],
              ['products', 'ZENTRA Products'],
              ['blog', 'Blog'],
              ['contact', 'Contact'],
            ] as [PageId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(id)}
              className={`block w-full text-left rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                currentPage === id
                  ? 'bg-orange-50 text-[#0b131b] border border-orange-200'
                  : 'text-slate-700 hover:bg-slate-900/[0.04]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
