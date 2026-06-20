import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

export default function Products() {
  const [active, setActive] = useState(0)
  const p = PRODUCTS[active]

  return (
    <section id="products" className="relative bg-surface py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal className="mb-14 md:mb-16">
          <DimensionLine label="02 — Products" className="text-steelLight mb-6 max-w-md" />
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] text-balance max-w-2xl">
            Eight roller product lines, one workshop.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-1 px-1">
              {PRODUCTS.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-4 text-left px-4 py-4 shrink-0 lg:shrink lg:w-full border-l-2 transition-all duration-300 ${
                    active === i
                      ? 'border-rust bg-ink/60'
                      : 'border-transparent hover:border-paper/30 hover:bg-ink/30'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      active === i ? 'text-rust' : 'text-steelLight'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-display uppercase font-bold text-lg whitespace-nowrap lg:whitespace-normal leading-tight transition-colors ${
                      active === i ? 'text-paper' : 'text-paper/55 group-hover:text-paper/80'
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/10] overflow-hidden mb-7">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <DimensionLine label={`Product ${String(active + 1).padStart(2, '0')} / ${String(PRODUCTS.length).padStart(2, '0')}`} color="text-paper" />
                  </div>
                </div>
                <h3 className="font-display font-extrabold uppercase text-3xl md:text-4xl mb-4 leading-tight">
                  {p.title}
                </h3>
                <p className="text-paper/80 leading-relaxed mb-4">{p.summary}</p>
                <p className="text-paper/55 leading-relaxed mb-7">{p.body}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-rust hover:gap-3 transition-all"
                >
                  Enquire about {p.title.toLowerCase()} <ArrowRight size={14} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
