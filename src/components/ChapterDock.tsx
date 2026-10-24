import React from 'react'
import { Box } from 'lucide-react'
import { CHAPTER_TABS, type PageId } from '../data/jenvoxData'

interface ChapterDockProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

/**
 * Sleek bottom floating 01–06 scene switcher echoing the 6 design screens,
 * styled in JENVOX warm porcelain + deep navy + orange accents.
 */
export const ChapterDock: React.FC<ChapterDockProps> = ({
  currentPage,
  onNavigate,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto max-w-[95vw]">
      <div className="flex items-center gap-1 rounded-full border border-[#0b131b]/10 bg-white/88 px-2 py-1.5 backdrop-blur-xl shadow-[0_12px_36px_rgba(11,19,27,0.12)] overflow-x-auto">
        <span className="hidden lg:inline-flex items-center gap-1.5 pl-2.5 pr-2 text-[11px] font-medium text-[#4b5b6b] border-r border-[#0b131b]/10 mr-1 whitespace-nowrap">
          <Box className="w-3.5 h-3.5 text-[#ff6b00]" />
          Drag 3D
        </span>
        {CHAPTER_TABS.map((tab) => {
          const active = currentPage === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#0b131b] text-white shadow-[0_4px_14px_rgba(11,19,27,0.28)]'
                  : 'text-[#3f4e5e] hover:text-[#0b131b] hover:bg-orange-50/70'
              }`}
            >
              <span
                className={`text-[10px] font-semibold ${
                  active ? 'text-[#ff8533]' : 'text-[#ea580c]'
                }`}
              >
                {tab.code}
              </span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
