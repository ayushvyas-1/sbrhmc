import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { COMPANY, CAPABILITIES } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="relative bg-ink py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <DimensionLine label="01 — About the workshop" className="text-steelLight mb-6" />
              <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] mb-6 text-balance">
                Twenty years of getting rollers right.
              </h2>
              <p className="text-paper/75 leading-relaxed mb-5">{COMPANY.intro}</p>
              <p className="text-paper/75 leading-relaxed">{COMPANY.introSecondary}</p>
            </Reveal>

            <Reveal delay={0.15} className="relative mt-10 overflow-hidden">
              <img
                src="/images/precision-measurement-bw.webp"
                alt="A technician measuring a roller journal with a micrometer for dimensional accuracy"
                className="w-full h-[260px] md:h-[320px] object-cover grayscale contrast-110"
              />
              <div className="absolute bottom-0 inset-x-0 bg-ink/80 backdrop-blur-sm px-4 py-3">
                <DimensionLine label="Every roller checked to spec before dispatch" color="text-paper/80" />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-px bg-line">
              {CAPABILITIES.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.05 }}
                  className={`bg-ink p-7 md:p-8 group hover:bg-surface transition-colors duration-300 ${
                    i === CAPABILITIES.length - 1 && CAPABILITIES.length % 2 === 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 size={18} className="text-rust mt-0.5 shrink-0" />
                    <h3 className="font-display font-bold text-xl uppercase leading-tight">
                      {c.title}
                    </h3>
                  </div>
                  <p className="text-paper/60 text-sm leading-relaxed pl-[30px]">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
