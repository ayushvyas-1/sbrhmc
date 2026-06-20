import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-[72px]">
        <a href="#top" className="flex items-center gap-3 group">
          {/* New Roller SVG Icon Replacement */}
          <svg width="34" height="34" viewBox="0 0 64 64" className="shrink-0 transition-transform duration-500 group-hover:rotate-[-12deg]">
            <defs>
              <linearGradient id="navRoller" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#60a5fa" />
                <stop offset="100%" stop-color="#1d4ed8" />
              </linearGradient>
              <linearGradient id="navShaft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#e2e8f0" />
                <stop offset="100%" stop-color="#64748b" />
              </linearGradient>
            </defs>
            <g transform="rotate(-23 32 32)">
              <path d="M 8,29 L 18,29 L 18,35 L 8,35 Z" fill="url(#navShaft)" />
              <path d="M 16,21 L 46,21 L 46,43 L 16,43 Z" fill="url(#navRoller)" />
              <ellipse cx="46" cy="32" rx="3.5" ry="11" fill="#1e3a8a" />
              <path d="M 46,29 L 56,29 L 56,35 L 46,35 Z" fill="url(#navShaft)" />
            </g>
          </svg>
          
          <span className="font-display font-bold tracking-wide text-lg md:text-xl leading-none uppercase">
            {COMPANY.shortName}
            <span className="block text-[0.55rem] font-mono font-normal tracking-widest2 text-steelLight normal-case">
              Corporation
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9 font-mono text-[0.72rem] uppercase tracking-widest2 text-paper/80">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="relative group py-2">
              {l.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-rust transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 border border-paper/25 hover:border-rust hover:bg-rust px-5 py-2.5 text-[0.72rem] font-mono uppercase tracking-widest2 transition-colors duration-300"
        >
          Get a quote
          <ArrowUpRight size={14} />
        </a>

        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-ink border-b border-line"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="font-display text-2xl uppercase tracking-wide"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={close}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-rust text-ink px-5 py-3 text-sm font-mono uppercase tracking-widest2"
              >
                Get a quote <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}