const ITEMS = ['Paper', 'Textile', 'Steel', 'Printing', 'Packaging', 'Food Processing', 'E-commerce Logistics', 'Plastics', 'Mining', 'Infrastructure']

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div id="marquee" className="relative bg-rust text-ink py-3.5 overflow-hidden border-y border-rustDeep/40">
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-display font-bold uppercase text-lg md:text-xl tracking-wide px-6">
              {item}
            </span>
            <span className="text-ink/40 text-lg">&#9670;</span>
          </div>
        ))}
      </div>
    </div>
  )
}
