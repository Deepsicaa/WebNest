import { motion } from 'framer-motion'

/* ── Shimmer wave ────────────────────────────────────────── */
function Shimmer({ className = '', style = {} }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ background: '#f0ecf9', ...style }}
    >
      <motion.div
        animate={{ x: ['-100%', '160%'] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.2 }}
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0.9) 55%, transparent 100%)',
        }}
      />
    </div>
  )
}

/* ── Card skeleton ───────────────────────────────────────── */
export function CardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl overflow-hidden"
      style={{ boxShadow: '0 4px 24px rgba(139,126,200,0.07)', border: '1.5px solid rgba(139,126,200,0.08)' }}
    >
      {/* Preview area */}
      <Shimmer className="h-44 rounded-none" style={{ borderRadius: 0, background: '#ede8f8' }} />

      <div className="px-4 pt-3.5 pb-4 space-y-2.5">
        <Shimmer className="h-4 w-20 rounded-full" style={{ background: '#f0ecf9' }} />
        <Shimmer className="h-3.5 w-3/4"            style={{ background: '#f5f3fb' }} />
        <Shimmer className="h-3   w-full"            style={{ background: '#f8f6fd' }} />
        <Shimmer className="h-3   w-5/6"             style={{ background: '#f8f6fd' }} />
        <div className="flex justify-between items-center pt-1">
          <Shimmer className="h-3 w-10" style={{ background: '#f0ecf9' }} />
          <Shimmer className="h-7 w-16 rounded-full" style={{ background: '#f0ecf9' }} />
        </div>
      </div>
    </motion.div>
  )
}

/* ── Category skeleton ───────────────────────────────────── */
export function CategorySkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl p-5 space-y-3"
      style={{ boxShadow: '0 4px 20px rgba(139,126,200,0.06)' }}
    >
      <Shimmer className="w-14 h-14 rounded-2xl" style={{ background: '#ede8f8' }} />
      <Shimmer className="h-3.5 w-3/4" />
      <Shimmer className="h-3 w-1/2"   />
    </motion.div>
  )
}

/* ── Grid skeleton ───────────────────────────────────────── */
export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04, duration: 0.4 }}
        >
          <CardSkeleton />
        </motion.div>
      ))}
    </div>
  )
}

/* ── Full-page loader ────────────────────────────────────── */
export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper">
      <div className="flex flex-col items-center gap-5">
        {/* Spinning rings */}
        <div className="relative w-14 h-14">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#8b7ec8', borderRightColor: '#c4b8f0' }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#e8784e', borderLeftColor: '#fcd5be' }}
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="absolute inset-[18%] rounded-full"
            style={{ background: 'linear-gradient(135deg, #c4b8f0, #fcd5be)' }}
          />
        </div>
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-ink-faint text-sm font-medium"
        >
          Loading your library…
        </motion.p>
      </div>
    </div>
  )
}
