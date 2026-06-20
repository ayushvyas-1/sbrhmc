import { motion } from 'framer-motion'

// The site's recurring signature motif: a CAD-style dimension line, lifted
// straight from the workshop's own AutoCAD roller drawings (tick-mark
// terminators + a centered mono label). Used as section eyebrows, stat
// callouts and image captions throughout.
export default function DimensionLine({ label, className = '', color = 'text-steelLight' }) {
  return (
    <div className={`dim-line ${color} ${className}`}>
      <span className="dim-rule" />
      {label && (
        <motion.span
          className="dim-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {label}
        </motion.span>
      )}
      <span className="dim-rule" />
    </div>
  )
}
