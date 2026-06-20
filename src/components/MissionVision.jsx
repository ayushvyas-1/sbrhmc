import { MISSION } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

export default function MissionVision() {
  return (
    <section className="relative bg-ink py-24 md:py-32 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal className="mb-14">
          <DimensionLine label="07 — Mission &amp; vision" className="text-steelLight mb-6 max-w-md" />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
          <Reveal>
            <span className="font-mono text-xs text-rust uppercase tracking-widest2">Mission</span>
            <p className="font-display font-bold text-2xl md:text-3xl leading-[1.25] mt-4 text-balance">
              {MISSION.mission}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="font-mono text-xs text-rust uppercase tracking-widest2">Vision</span>
            <p className="font-display font-bold text-2xl md:text-3xl leading-[1.25] mt-4 text-balance">
              {MISSION.vision}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
