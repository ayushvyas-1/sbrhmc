import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { INDUSTRIES, OTHER_INDUSTRIES_TEXT } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

function IndustryCard({ ind, index, open, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="border border-line"
    >
      <button
        onClick={onToggle}
        className="w-full relative aspect-[16/9] overflow-hidden text-left group"
      >
        <img
          src={ind.image}
          alt={`${ind.title} industry rollers manufactured by Shree Brhm Corporation`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="absolute inset-0 flex items-end justify-between p-5 md:p-6">
          <div>
            <span className="font-mono text-[0.65rem] text-rust uppercase tracking-widest2">
              {String(index + 1).padStart(2, '0')} / {String(INDUSTRIES.length).padStart(2, '0')}
            </span>
            <h3 className="font-display font-extrabold uppercase text-2xl md:text-3xl mt-1">
              {ind.title}
            </h3>
          </div>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0 w-9 h-9 border border-paper/40 flex items-center justify-center bg-ink/40"
          >
            <Plus size={16} />
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-surface"
          >
            <ul className="p-6 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {ind.items.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-paper/75 text-sm">
                  <span className="w-1.5 h-1.5 bg-rust shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Industries() {
  const [openId, setOpenId] = useState(INDUSTRIES[0].id)

  return (
    <section id="industries" className="relative bg-ink py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal className="mb-14 md:mb-16 max-w-2xl">
          <DimensionLine label="05 — Industries" className="text-steelLight mb-6 max-w-md" />
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] text-balance">
            Built for the lines that can&rsquo;t stop.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {INDUSTRIES.map((ind, i) => (
            <IndustryCard
              key={ind.id}
              ind={ind}
              index={i}
              open={openId === ind.id}
              onToggle={() => setOpenId(openId === ind.id ? null : ind.id)}
            />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 border border-line p-8 md:p-10 bg-surface/60">
          <DimensionLine label="Other industries" className="text-rust mb-5 max-w-xs" />
          <p className="text-paper/70 leading-relaxed max-w-3xl">{OTHER_INDUSTRIES_TEXT}</p>
        </Reveal>
      </div>
    </section>
  )
}
