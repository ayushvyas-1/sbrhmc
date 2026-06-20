import { motion } from 'framer-motion'
import { CAPACITY } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

export default function Capacity() {
  return (
    <section className="relative bg-surface2 py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal className="mb-12">
          <DimensionLine label="04 — Shop capacity" className="text-steelLight mb-6 max-w-md" />
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] text-balance max-w-2xl">
            Drawn, toleranced, and built in-house.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative border border-line bg-ink/40 mb-14">
          <div className="flex items-center justify-between px-5 py-3 border-b border-line">
            <span className="font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight">
              Workshop drawing — press section felt roll
            </span>
            <span className="font-mono text-[0.65rem] text-rust uppercase tracking-widest2 hidden sm:inline">
              Engineering / CAD
            </span>
          </div>
          <img
            src="/images/cad-press-section-roll.webp"
            alt="An AutoCAD engineering drawing of a press section felt roll showing bearing centre-to-centre, journal diameters and lock-nut specification, drawn in-house"
            className="w-full object-contain bg-[#0b0d11]"
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-10 md:gap-16">
          {CAPACITY.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <span className="font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight">
                {c.label}
              </span>
              <div className="font-display font-extrabold uppercase text-3xl md:text-4xl text-rust leading-tight mt-2 mb-1">
                {c.value}
              </div>
              <div className="font-display font-bold uppercase text-xl text-paper/70 mb-4">{c.sub}</div>
              <div className="relative h-px bg-line overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.3, delay: i * 0.15 + 0.2, ease: [0.65, 0, 0.35, 1] }}
                  className="absolute inset-y-0 left-0 bg-rust"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
