import { motion } from 'framer-motion'
import { SERVICES } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section id="services" className="relative bg-ink py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <DimensionLine label="03 — Services" className="text-steelLight mb-6 max-w-md" />
              <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] mb-6 text-balance">
                Maintenance keeps a line running. We keep the maintenance.
              </h2>
              <p className="text-paper/70 leading-relaxed">
                From overhauls to ultrasonic testing, every roller service we offer
                exists to get a roller back on the line — balanced, true, and within
                tolerance.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="relative mt-10 overflow-hidden hidden lg:block">
              <img
                src="/images/rollers-floor-pair.webp"
                alt="A finished roller alongside an in-progress roller covering on the workshop floor"
                className="w-full h-[280px] object-cover"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.code}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center justify-between gap-6 py-6 border-b border-line"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-rust tabular-nums shrink-0 whitespace-nowrap">{s.code}</span>
                  <h3 className="font-display font-bold uppercase text-xl md:text-2xl leading-tight group-hover:text-rust transition-colors">
                    {s.title}
                  </h3>
                </div>
                <span className="hidden sm:block font-mono text-steelLight text-xs shrink-0">
                  &#10148;
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
