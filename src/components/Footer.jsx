import { COMPANY, NAV_LINKS } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-line py-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-display font-bold uppercase tracking-wide text-lg">
            {COMPANY.shortName} <span className="text-steelLight font-normal">Corporation</span>
          </span>
          <p className="font-mono text-[0.65rem] text-steelLight uppercase tracking-widest2 mt-1.5">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-2 font-mono text-[0.68rem] uppercase tracking-widest2 text-paper/60">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-rust transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
