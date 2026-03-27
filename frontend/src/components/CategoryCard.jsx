import React from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate } from 'framer-motion'
import { CATEGORIES } from '../constants/categories'

const EMOJI = {
  'Entertainment':      '🎬',
  'Games':              '🎮',
  'Movies':             '🍿',
  'Study':              '📖',
  'Exams':              '🏆',
  'AI Tools':           '🤖',
  'Productivity':       '⚡',
  'Developer Tools':    '💻',
  'Design Tools':       '🎨',
  'Knowledge & Social': '🌍',
}

export default function CategoryCard({ category, websiteCount, index = 0 }) {
  const meta = CATEGORIES.find(c => c.name === category) || CATEGORIES[0]
  const Icon = meta.icon
  const emoji = EMOJI[category] || '✨'

  /* ── 3D tilt ── */
  const rotMX = useMotionValue(0)
  const rotMY = useMotionValue(0)
  const rotX  = useSpring(useTransform(rotMY, [-60, 60], [10, -10]), { stiffness: 150, damping: 20 })
  const rotY  = useSpring(useTransform(rotMX, [-60, 60], [-10, 10]), { stiffness: 150, damping: 20 })

  /* ── Moving spotlight ── */
  const glX    = useMotionValue(50)
  const glY    = useMotionValue(50)
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glX}% ${glY}%, ${meta.iconBg} 0%, transparent 72%)`

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    rotMX.set(e.clientX - r.left - r.width  / 2)
    rotMY.set(e.clientY - r.top  - r.height / 2)
    glX.set(((e.clientX - r.left) / r.width)  * 100)
    glY.set(((e.clientY - r.top)  / r.height) * 100)
  }
  function onLeave() {
    rotMX.set(0); rotMY.set(0)
    glX.set(50);  glY.set(50)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '900px' }}
    >
      <Link to={`/category/${encodeURIComponent(category)}`}>
        <motion.div
          style={{
            rotateX: rotX,
            rotateY: rotY,
            transformStyle: 'preserve-3d',
            background: `linear-gradient(145deg, #ffffff, ${meta.bg})`,
            border: `1.5px solid ${meta.border}`,
          }}
          whileHover={{
            scale: 1.06,
            boxShadow: `0 20px 48px -8px ${meta.iconColor}28, 0 0 0 1.5px ${meta.border}`,
          }}
          whileTap={{ scale: 0.97 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative rounded-3xl p-5 cursor-pointer overflow-hidden group"
        >
          {/* Moving spotlight */}
          <motion.div
            style={{ background: glowBg }}
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-80 transition-opacity duration-300"
          />

          {/* Corner radial glow */}
          <div
            className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"
            style={{ background: meta.iconColor }}
          />

          {/* Decorative dot pattern top-right */}
          <div className="absolute top-2.5 right-3 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
            {[0,1,2].map(row => (
              <div key={row} className="flex gap-1 mb-1">
                {[0,1,2].map(col => (
                  <div key={col} className="w-1 h-1 rounded-full" style={{ background: meta.iconColor }} />
                ))}
              </div>
            ))}
          </div>

          {/* Icon box */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: [-2, 2, -2, 0] }}
            transition={{ duration: 0.4 }}
            className="relative z-10 mb-4 flex items-center justify-center rounded-2xl shadow-md"
            style={{
              width: 56,
              height: 56,
              background: `linear-gradient(135deg, ${meta.iconBg}, ${meta.border})`,
              boxShadow: `0 4px 16px ${meta.iconColor}30`,
            }}
          >
            <Icon weight="duotone" size={28} color={meta.iconColor} />
          </motion.div>

          {/* Text */}
          <h3
            className="font-bold text-sm mb-0.5 relative z-10 leading-tight"
            style={{ color: meta.text }}
          >
            {category}
          </h3>
          <p className="text-ink-faint text-xs leading-relaxed">{meta.tagline}</p>

          {websiteCount !== undefined && (
            <p className="text-ink-faint text-xs mt-1.5 font-medium">{websiteCount} sites</p>
          )}

          {/* Emoji accent — bottom right */}
          <div
            className="absolute bottom-3 right-4 text-xl opacity-20 group-hover:opacity-50 transition-all duration-300 select-none"
            style={{ filter: 'saturate(0.4)' }}
          >
            {emoji}
          </div>

          {/* Bottom shelf accent */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl"
            style={{ background: `linear-gradient(to right, transparent, ${meta.iconColor}60, transparent)` }}
          />
        </motion.div>
      </Link>
    </motion.div>
  )
}
