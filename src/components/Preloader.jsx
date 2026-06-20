import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center"
        >
          {/* Animated Roller Logo */}
          <motion.svg 
            width="56" 
            height="56" 
            viewBox="0 0 64 64" 
            className="mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <defs>
              <linearGradient id="loadRoller" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#60a5fa" />
                <stop offset="100%" stop-color="#1d4ed8" />
              </linearGradient>
              <linearGradient id="loadShaft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#e2e8f0" />
                <stop offset="100%" stop-color="#64748b" />
              </linearGradient>
            </defs>
            <motion.g 
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: -23, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '32px 32px' }}
            >
              <path d="M 8,29 L 18,29 L 18,35 L 8,35 Z" fill="url(#loadShaft)" />
              <motion.path 
                d="M 16,21 L 46,21 L 46,43 L 16,43 Z" 
                fill="url(#loadRoller)"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                style={{ transformOrigin: '16px 32px' }}
              />
              <ellipse cx="46" cy="32" rx="3.5" ry="11" fill="#1e3a8a" />
              <path d="M 46,29 L 56,29 L 56,35 L 46,35 Z" fill="url(#loadShaft)" />
            </motion.g>
          </motion.svg>

          <motion.span 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight"
          >
            Shree Brhm Corporation
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}