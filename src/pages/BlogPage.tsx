import React from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { BLOG_POSTS, type BlogPostItem } from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'

interface BlogPageProps {
  onSelectPost: (post: BlogPostItem) => void
}

export const BlogPage: React.FC<BlogPageProps> = ({ onSelectPost }) => {
  return (
    <section
      id="blog"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-slate-900/[0.07]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 min-h-[250px]">
        <div className="lg:col-span-7 pointer-events-auto space-y-5">
          <div className="pill-badge">
            <BookOpen className="w-3.5 h-3.5 text-[#ff6b00]" />
            <span>Engineering Journal</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0b131b]">
            Ideas, Architecture &
            <br />
            Applied Intelligence.
          </h1>

          <p className="max-w-lg text-[15px] sm:text-base leading-relaxed text-[#3f4e5e]">
            Notes from JENVOX Internals LLP on building resilient AI systems,
            enterprise automation, and the ZENTRA product suite.
          </p>
        </div>

        <div
          data-scene-slot="blog"
          className="lg:col-span-5 h-[220px] sm:h-[240px] lg:h-[270px] pointer-events-none"
        />
      </div>

      <div className="pointer-events-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {BLOG_POSTS.map((post) => (
          <GlassCard
            key={post.id}
            onClick={() => onSelectPost(post)}
            className="p-6 sm:p-7 flex flex-col justify-between cursor-pointer group hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                <span
                  className="rounded-full px-2.5 py-0.5 font-semibold border border-slate-900/10 bg-white"
                  style={{ color: post.accent }}
                >
                  {post.tag}
                </span>
                <span>
                  {post.date} · {post.readTime}
                </span>
              </div>

              <h2 className="text-lg font-semibold leading-snug text-[#0b131b] group-hover:text-[#e05600] transition-colors">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3f4e5e]">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#0b131b]/[0.08]">
              <span className="text-xs font-semibold text-[#e05600]">
                Read article
              </span>
              <ArrowRight className="w-4 h-4 text-[#4b5b6b] group-hover:text-[#0b131b] group-hover:translate-x-1 transition-all" />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
