/**
 * Reusable scroll-triggered animation wrappers.
 *
 * <AnimatedSection>          — fade + rise on scroll
 * <StaggerGrid cols="4">     — stagger children as they enter viewport
 * <StaggerItem>              — individual stagger child
 * <SplitHeading text="…" />  — word-by-word text reveal
 */
import { motion } from 'framer-motion'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

/* ── Fade + slide up ─────────────────────────────────────── */
export function AnimatedSection({ children, className = '', delay = 0, y = 36 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-72px' }}
      transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Stagger container ───────────────────────────────────── */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren:  0.08,
      delayChildren:    0.05,
    },
  },
}

export function StaggerGrid({ children, className = '' }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Individual stagger item ─────────────────────────────── */
const itemVariants = {
  hidden:   { opacity: 0, y: 32, scale: 0.96 },
  visible:  {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.58, ease: EASE_OUT_EXPO },
  },
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  )
}

/* ── Word-by-word text reveal ────────────────────────────── */
export function SplitHeading({ text, className = '', tag: Tag = 'h2', delay = 0 }) {
  const words = text.split(' ')
  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.09, delayChildren: delay }}
        className="inline"
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden:  { opacity: 0, y: 28, rotateX: -20 },
              visible: { opacity: 1, y: 0,  rotateX: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
            }}
            className="inline-block mr-[0.28em]"
            style={{ perspective: 600 }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  )
}

/* ── Number count-up ─────────────────────────────────────── */
export function AnimatedNumber({ value, suffix = '', className = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 160, damping: 16 }}
      className={className}
    >
      {value}{suffix}
    </motion.span>
  )
}
