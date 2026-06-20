import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { COMPANY } from '../data/content'
import DimensionLine from './DimensionLine'
import Reveal from './Reveal'

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', required: true, span: 'col-span-1' },
  { name: 'email', label: 'Mail ID', type: 'email', required: true, span: 'col-span-1' },
  { name: 'phone', label: 'Contact number', type: 'tel', required: true, span: 'col-span-1' },
  { name: 'company', label: 'Company name', type: 'text', required: false, span: 'col-span-1' },
]

export default function EnquiryForm() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', company: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const update = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!values.name || !values.email || !values.phone || !values.message) return
    setStatus('sending')
    // NOTE: wire this up to your backend / form endpoint (e.g. Formspree,
    // a serverless function, or your own API) — this just simulates a send.
    setTimeout(() => setStatus('sent'), 900)
  }

  return (
    <section id="contact" className="relative bg-ink py-24 md:py-32 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal className="mb-14 max-w-2xl">
          <DimensionLine label="09 — Enquiry" className="text-steelLight mb-6 max-w-md" />
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-[0.95] text-balance">
            Tell us what&rsquo;s on the line.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={submit} className="relative">
              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 bg-ink flex flex-col items-center justify-center text-center px-6 border border-line"
                  >
                    <CheckCircle2 size={40} className="text-rust mb-4" />
                    <h3 className="font-display font-bold uppercase text-2xl mb-2">Enquiry received</h3>
                    <p className="text-paper/65 max-w-sm">
                      We&rsquo;ll get back to you shortly. For anything urgent, call us
                      directly at {COMPANY.phones[0]}.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
                {FIELDS.map((f) => (
                  <div key={f.name} className={f.span}>
                    <label className="block font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight mb-2">
                      {f.label} {f.required && <span className="text-rust">*</span>}
                    </label>
                    <input
                      type={f.type}
                      required={f.required}
                      value={values[f.name]}
                      onChange={update(f.name)}
                      className="w-full bg-transparent border-b border-line focus:border-rust outline-none py-2.5 text-paper placeholder:text-paper/30 transition-colors"
                      placeholder={f.label}
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[0.65rem] uppercase tracking-widest2 text-steelLight mb-2">
                    Enquiry details <span className="text-rust">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={values.message}
                    onChange={update('message')}
                    className="w-full bg-transparent border-b border-line focus:border-rust outline-none py-2.5 text-paper placeholder:text-paper/30 transition-colors resize-none"
                    placeholder="Roller type, dimensions, application, timeline..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-9 inline-flex items-center gap-2.5 bg-rust hover:bg-rustDeep disabled:opacity-60 text-ink px-8 py-4 font-mono text-sm uppercase tracking-widest2 transition-colors"
              >
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                {status !== 'sending' && <Send size={15} />}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="border border-line p-7 md:p-9 h-full">
              <DimensionLine label="Factory address" className="text-rust mb-5 max-w-[180px]" />
              <div className="flex gap-3 mb-7">
                <MapPin size={18} className="text-steelLight shrink-0 mt-0.5" />
                <p className="text-paper/75 leading-relaxed text-sm">{COMPANY.address}</p>
              </div>

              <DimensionLine label="Phone" className="text-rust mb-5 max-w-[100px]" />
              <div className="flex flex-col gap-2.5 mb-7">
                {COMPANY.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="flex items-center gap-3 text-paper/85 hover:text-rust transition-colors text-sm">
                    <Phone size={16} className="text-steelLight shrink-0" />
                    {p}
                  </a>
                ))}
              </div>

              <DimensionLine label="Email" className="text-rust mb-5 max-w-[100px]" />
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-paper/85 hover:text-rust transition-colors text-sm">
                <Mail size={16} className="text-steelLight shrink-0" />
                {COMPANY.email}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
