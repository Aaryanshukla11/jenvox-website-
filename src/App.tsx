import { useCallback, useEffect, useState } from 'react'
import {
  type BlogPostItem,
  type PageId,
  type SolutionItem,
  type ZentraProductItem,
} from './data/jenvoxData'
import { JenvoxStage } from './components/three/JenvoxStage'
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary'
import { Navbar } from './components/Navbar'
import { ChapterDock } from './components/ChapterDock'
import { Footer } from './components/Footer'
import { DetailModals } from './components/DetailModals'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { SolutionsPage } from './pages/SolutionsPage'
import { BrandsPage } from './pages/BrandsPage'
import { ProductsPage } from './pages/ProductsPage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'

const SECTION_ORDER: PageId[] = [
  'home',
  'about',
  'solutions',
  'brands',
  'products',
  'blog',
  'contact',
]

export function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home')
  const [hoveredSolutionIdx, setHoveredSolutionIdx] = useState<number | null>(null)
  const [hoveredBrand, setHoveredBrand] = useState<'jenvox' | 'zentra' | null>(null)
  const [hoveredProductAccent, setHoveredProductAccent] = useState<string | null>(null)
  const [preselectedProjectType, setPreselectedProjectType] = useState<string>('')

  const [activeSolution, setActiveSolution] = useState<SolutionItem | null>(null)
  const [activeProduct, setActiveProduct] = useState<ZentraProductItem | null>(null)
  const [activeBlogPost, setActiveBlogPost] = useState<BlogPostItem | null>(null)

  const scrollToSection = useCallback((sectionId: PageId) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveSection(sectionId)
    window.history.replaceState(null, '', `#${sectionId}`)
  }, [])

  // Initial hash jump if opened with #solutions, #products, #contact, etc.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as PageId
    if (SECTION_ORDER.includes(hash) && hash !== 'home') {
      const el = document.getElementById(hash)
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
      }
    }
  }, [])

  // Real-time scroll-spy updating active navbar pill & 01–06 chapter dock as user scrolls
  useEffect(() => {
    let rafId = 0

    const updateActiveFromScroll = () => {
      const triggerY = window.innerHeight * 0.38
      let current: PageId = 'home'

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          current = id
        }
      }

      setActiveSection(current)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        updateActiveFromScroll()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateActiveFromScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const closeModals = () => {
    setActiveSolution(null)
    setActiveProduct(null)
    setActiveBlogPost(null)
  }

  const handleContactWithType = (projectType: string) => {
    setPreselectedProjectType(projectType)
    closeModals()
    scrollToSection('contact')
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f9f9f7] text-[#0b131b]">
      {/* Persistent Real-Time Interactive 3D WebGL Background Stage */}
      <WebGLErrorBoundary>
        <JenvoxStage
          activeSection={activeSection}
          hoveredSolutionIdx={hoveredSolutionIdx}
          hoveredBrand={hoveredBrand}
          hoveredProductAccent={hoveredProductAccent}
        />
      </WebGLErrorBoundary>

      {/* Top Navigation (auto-highlights current section on scroll & smoothly jumps on click) */}
      <Navbar currentPage={activeSection} onNavigate={scrollToSection} />

      {/* Continuous Scroll Storytelling Flow: 01 Home -> 02 About -> 03 Solutions -> 04 Brands -> 05 ZENTRA -> Blog -> 06 Contact */}
      <main className="relative z-10 flex-1 pointer-events-none">
        <HomePage onNavigate={scrollToSection} />
        <AboutPage onNavigate={scrollToSection} />
        <SolutionsPage
          onHoverSolution={setHoveredSolutionIdx}
          onSelectSolution={setActiveSolution}
        />
        <BrandsPage
          onNavigate={scrollToSection}
          onHoverBrand={setHoveredBrand}
          onHoverProduct={setHoveredProductAccent}
          onSelectProduct={setActiveProduct}
        />
        <ProductsPage
          onNavigate={scrollToSection}
          onHoverProduct={setHoveredProductAccent}
          onSelectProduct={setActiveProduct}
        />
        <BlogPage onSelectPost={setActiveBlogPost} />
        <ContactPage
          key={preselectedProjectType || 'default'}
          initialProjectType={preselectedProjectType}
        />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Floating 01-06 Chapter Progress & Quick-Jump Dock */}
      <ChapterDock currentPage={activeSection} onNavigate={scrollToSection} />

      {/* Interactive Solution, Product & Blog Modals */}
      <DetailModals
        solution={activeSolution}
        product={activeProduct}
        blogPost={activeBlogPost}
        onClose={closeModals}
        onContactWithType={handleContactWithType}
      />
    </div>
  )
}

export default App
