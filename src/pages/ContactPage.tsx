import React, { useState } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/jenvoxData'
import { GlassCard } from '../components/GlassCard'
import {
  SocialGithubIcon,
  SocialLinkedInIcon,
  SocialYoutubeIcon,
} from '../components/BrandMarks'

interface ContactPageProps {
  initialProjectType?: string
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialProjectType = '',
}) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(initialProjectType)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_INFO.email).catch(() => {})
    setCopiedEmail(true)
    window.setTimeout(() => setCopiedEmail(false), 1800)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section
      id="contact"
      className="relative z-10 pointer-events-none scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 pt-20 sm:pt-24 pb-44 border-t border-slate-900/[0.07]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
        {/* Left Contact Details Column */}
        <div className="lg:col-span-6 pointer-events-auto space-y-6 pt-2">
          <div className="pill-badge">Get in Touch</div>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.025em] text-slate-950">
            Let&apos;s Build
            <br />
            Something Together.
          </h1>

          <p className="max-w-md text-[15px] sm:text-base leading-relaxed text-slate-600">
            Have a project, partnership or product idea? We&apos;d love to hear
            from you.
          </p>

          {/* Contact Info Rows */}
          <div className="space-y-3.5 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex items-center gap-3.5 text-left cursor-pointer"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 shadow-sm group-hover:border-orange-400/60 transition-colors">
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Mail className="w-4 h-4 text-[#0b131b] group-hover:text-[#ff6b00] transition-colors" />
                )}
              </span>
              <span className="text-[15px] font-medium text-[#0b131b] group-hover:text-[#e05600] transition-colors">
                {CONTACT_INFO.email}
                {copiedEmail && (
                  <span className="ml-2 text-xs font-semibold text-emerald-600">
                    Copied
                  </span>
                )}
              </span>
            </button>

            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="group flex items-center gap-3.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 shadow-sm group-hover:border-orange-400/60 transition-colors">
                <Phone className="w-4 h-4 text-[#0b131b] group-hover:text-[#ff6b00] transition-colors" />
              </span>
              <span className="text-[15px] font-medium text-[#0b131b] group-hover:text-[#e05600] transition-colors">
                {CONTACT_INFO.phone}
              </span>
            </a>

            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 shadow-sm">
                <MapPin className="w-4 h-4 text-[#0b131b]" />
              </span>
              <span className="text-[15px] font-medium text-[#0b131b]">
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>

          {/* 4 Social Glass Squares */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="#contact"
              aria-label="LinkedIn"
              onClick={(e) => e.preventDefault()}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 text-[#223242] shadow-sm hover:bg-white hover:text-[#ff6b00] hover:border-orange-300 transition-all"
            >
              <SocialLinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              aria-label="GitHub"
              onClick={(e) => e.preventDefault()}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 text-[#223242] shadow-sm hover:bg-white hover:text-[#ff6b00] hover:border-orange-300 transition-all"
            >
              <SocialGithubIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              aria-label="X"
              onClick={(e) => e.preventDefault()}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 text-[#223242] shadow-sm hover:bg-white hover:text-[#ff6b00] hover:border-orange-300 transition-all text-sm font-bold"
            >
              𝕏
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              onClick={(e) => e.preventDefault()}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0b131b]/10 bg-white/90 text-[#223242] shadow-sm hover:bg-white hover:text-[#ff6b00] hover:border-orange-300 transition-all"
            >
              <SocialYoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Interactive Glassmorphic Contact Form */}
        <div className="lg:col-span-6 pointer-events-auto">
          <GlassCard className="p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-50">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Message Received
                </h2>
                <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="text-[#0b131b] font-semibold">{name}</span>. Our
                  team at JENVOX Internals LLP will review your inquiry
                  {projectType ? ` regarding ${projectType}` : ''} and respond shortly at{' '}
                  <span className="text-[#e05600] font-medium">{email}</span>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-glass rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-[#0b131b]/10 bg-white/95 px-4 py-3 text-sm text-[#0b131b] placeholder-slate-400 focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-[#0b131b]/10 bg-white/95 px-4 py-3 text-sm text-[#0b131b] placeholder-slate-400 focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                  />
                </div>

                <div className="relative">
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={`w-full appearance-none rounded-xl border border-[#0b131b]/10 bg-white/95 px-4 py-3 pr-10 text-sm focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all ${
                      projectType ? 'text-[#0b131b]' : 'text-slate-400'
                    }`}
                  >
                    <option value="" className="bg-white text-slate-400">
                      Project Type
                    </option>
                    {CONTACT_INFO.projectTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="bg-white text-[#0b131b]"
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>

                <div>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your Message"
                    className="w-full resize-none rounded-xl border border-[#0b131b]/10 bg-white/95 px-4 py-3 text-sm text-[#0b131b] placeholder-slate-400 focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-ice w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </GlassCard>
        </div>
      </div>

      {/* Bottom 3D Particle Dot-Wave Terrain Anchor */}
      <div
        data-band-anchor="contact-terrain"
        className="pointer-events-none absolute left-0 right-0 bottom-16 h-2"
      />
    </section>
  )
}
