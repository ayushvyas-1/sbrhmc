import { useRef } from 'react'
import { motion } from 'framer-motion'
import { GALLERY_IMAGES } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

const CAPTIONS = [
  'Roller pair, finished and in-progress',
  'Floor-ready: finished black cover beside an unwrapped core',
  'Bearing seat detail on a freshly coated roller',
  'Hard chrome roller cured and racked in the yard',
  'Mixed stock — sleeves, cores and finished covers',
  'Cream-finish roller staged for final inspection',
  'Outbound: finished rollers loaded for delivery',
]

export default function Gallery() {
  const trackRef = useRef(null)

  return (
    <section className="relative bg-surface py-24 md:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-10">
        <Reveal className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <DimensionLine label="08 — From the floor" className="text-steelLight mb-6 max-w-md" />
            <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] text-balance">
              Drag through the workshop.
            </h2>
          </div>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight hidden md:block">
            Click and drag &rarr;
          </span>
        </Reveal>
      </div>

      <motion.div ref={trackRef} className="overflow-hidden cursor-grab active:cursor-grabbing px-6 md:px-10">
        <motion.div
          drag="x"
          dragConstraints={{ left: -(GALLERY_IMAGES.length * 360), right: 0 }}
          whileTap={{ cursor: 'grabbing' }}
          className="flex gap-5 w-max"
        >
          {GALLERY_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`relative shrink-0 w-[270px] md:w-[340px] overflow-hidden select-none ${
                i % 2 === 0 ? 'h-[360px] md:h-[440px]' : 'h-[300px] md:h-[360px] self-end'
              }`}
            >
              <img
                src={src}
                alt={CAPTIONS[i] || 'Roller manufacturing at Shree Brhm Corporation'}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-ink/90 to-transparent">
                <span className="font-mono text-[0.62rem] text-paper/80 uppercase tracking-wide leading-snug block">
                  {CAPTIONS[i]}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
