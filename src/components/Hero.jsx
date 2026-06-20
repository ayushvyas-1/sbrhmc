import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { COMPANY, STATS } from '../data/content'
import DimensionLine from './DimensionLine'
import useCountUp from '../hooks/useCountUp'

function Stat({ s }) {
  const [ref, val] = useCountUp(s.value, { duration: 1.8 })
  return (
    <div ref={ref} className="flex flex-col">
      <span className="font-display text-3xl md:text-4xl font-bold tabular-nums leading-none">
        {val.toLocaleString()}
        <span className="text-rust">{s.suffix}</span>
      </span>
      <span className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-widest2 text-steelLight">
        {s.label}
      </span>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <img
          src="/images/roller-chrome-mirror-hero.webp"
          alt="Mirror-finish hard chrome plated roller fresh off the line at Shree Brhm Corporation"
          className="w-full h-full min-h-[100svh] object-cover object-center"
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/10 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative min-h-[100svh] max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pt-28 pb-16 md:pb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-5"
        >
          <DimensionLine label="Est. — 20+ years in roller engineering" className="max-w-md text-chrome" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold uppercase leading-[0.92] text-[14vw] md:text-[7.2vw] lg:text-[6.4vw] tracking-tight text-balance max-w-5xl"
        >
          Rollers engineered
          <br />
          to <span className="text-rust">outlast</span> the line.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 max-w-xl text-paper/75 text-base md:text-lg leading-relaxed"
        >
          {COMPANY.name} builds, coats, and rebuilds rubber, polyurethane, composite
          and metal rollers for paper, textile, steel, printing and packaging lines
          across India — from our Ahmedabad workshop floor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-rust hover:bg-rustDeep text-ink px-7 py-3.5 font-mono text-sm uppercase tracking-widest2 transition-colors"
          >
            Request a quote
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 border border-paper/25 hover:border-paper px-7 py-3.5 font-mono text-sm uppercase tracking-widest2 transition-colors"
          >
            View products
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-line pt-6 max-w-3xl"
        >
          {STATS.map((s) => (
            <Stat key={s.label} s={s} />
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#marquee"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
        className="hidden md:flex absolute bottom-7 right-8 items-center gap-2 text-paper/50 font-mono text-[0.65rem] uppercase tracking-widest2"
      >
        Scroll <ArrowDown size={14} />
      </motion.a>
    </section>
  )
}
