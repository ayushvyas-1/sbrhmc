import { useState } from 'react'
import { motion } from 'framer-motion'
import { COMPOUNDS } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

function Tile({ c, index }) {
  const [hover, setHover] = useState(false)
  return (
    <motion.button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => setHover((v) => !v)}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: (index % 9) * 0.04 }}
      className="relative aspect-square border border-line bg-ink hover:border-rust transition-colors p-3 md:p-4 flex flex-col justify-between text-left overflow-hidden group"
    >
      <span className="font-mono text-[0.6rem] text-steelLight">{String(index + 1).padStart(2, '0')}</span>
      <span className="font-display font-extrabold uppercase text-2xl md:text-3xl leading-none group-hover:text-rust transition-colors">
        {c.code}
      </span>
      <motion.div
        animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 8 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-surface2/97 p-3 md:p-4 flex flex-col justify-center pointer-events-none"
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-widest2 text-rust mb-1.5">
          {c.name}
        </span>
        <span className="text-paper/75 text-[0.72rem] leading-snug">{c.note}</span>
      </motion.div>
    </motion.button>
  )
}

export default function Compounds() {
  return (
    <section id="compounds" className="relative bg-surface py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <DimensionLine label="06 — Compounds" className="text-steelLight mb-6 max-w-md" />
              <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] mb-6 text-balance">
                Nine polymer families. One mixing floor.
              </h2>
              <p className="text-paper/70 leading-relaxed">
                We work with an extensive range of polymers to produce highly
                specialised, proprietary rubber compounds in liquid or slab form for
                calendering, compression moulding and casting. Hover or tap a
                material for what it&rsquo;s built for.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-3 gap-3 md:gap-4 max-w-xl">
              {COMPOUNDS.map((c, i) => (
                <Tile key={c.code} c={c} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
