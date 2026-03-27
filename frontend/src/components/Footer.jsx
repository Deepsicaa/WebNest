import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import WebNestLogo from './WebNestLogo'
import { CATEGORIES } from '../constants/categories'

const BROWSE_LINKS = [
  'AI Tools', 'Developer Tools', 'Design Tools', 'Study', 'Productivity',
]

const ACCOUNT_LINKS = [
  { label: 'Sign In',    to: '/login'     },
  { label: 'Register',   to: '/register'  },
  { label: 'My Library', to: '/dashboard' },
  { label: 'Explore',    to: '/explore'   },
]

/* ── Animated sparkle / heart icon ───────────────────────── */
function HeartIcon() {
  return (
    <motion.span
      animate={{ scale: [1, 1.35, 1], rotate: [0, -8, 8, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      className="inline-flex items-center justify-center select-none"
      style={{ fontSize: 16 }}
    >
      <span
        style={{
          background: 'linear-gradient(135deg, #f472b6, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 6px rgba(168,85,247,0.4))',
        }}
      >
        ♥
      </span>
    </motion.span>
  )
}

/* ── Floating sparkle dot ────────────────────────────────── */
function Sparkle({ style, delay }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 3 + Math.random(), repeat: Infinity, delay, ease: 'easeInOut' }}
      className="absolute pointer-events-none rounded-full"
      style={{ width: 6, height: 6, background: 'linear-gradient(135deg, #c084fc, #f9a8d4)', ...style }}
    />
  )
}

/* ── Section heading ─────────────────────────────────────── */
function FooterHeading({ children }) {
  return (
    <h4 className="text-sm font-bold mb-4 tracking-wide"
      style={{ color: '#8b7ec8', letterSpacing: '0.05em' }}>
      {children}
    </h4>
  )
}

/* ── Footer link ─────────────────────────────────────────── */
function FooterLink({ to, children }) {
  return (
    <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
      <Link
        to={to}
        className="text-sm transition-colors duration-200"
        style={{ color: '#9b8ec4' }}
        onMouseEnter={e => (e.target.style.color = '#6d28d9')}
        onMouseLeave={e => (e.target.style.color = '#9b8ec4')}
      >
        {children}
      </Link>
    </motion.li>
  )
}

/* ══════════════════════════════════════════════════════════ */
export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(240,235,255,0.45) 100%)',
        borderTop: '1px solid rgba(196,184,240,0.25)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #e9d5ff, transparent)' }} />
      <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full pointer-events-none blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #fce7f3, transparent)' }} />

      {/* Floating sparkles */}
      <Sparkle style={{ top: '18%', left: '12%' }}  delay={0}   />
      <Sparkle style={{ top: '40%', left: '28%' }}  delay={0.7} />
      <Sparkle style={{ top: '22%', right: '18%' }} delay={1.2} />
      <Sparkle style={{ top: '55%', right: '35%' }} delay={0.4} />
      <Sparkle style={{ bottom: '28%', left: '45%' }} delay={1.8} />

      {/* ── Top content grid ── */}
      <div className="section-container pt-14 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <motion.div whileHover={{ rotate: -8, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }}>
                <WebNestLogo size="sm" />
              </motion.div>
              <span className="font-display font-bold text-xl">
                <span className="text-gray-700">Web</span>
                <span style={{ background: 'linear-gradient(135deg,#8b7ec8,#e8784e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nest</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: '#9b8ec4' }}>
              Your cozy digital library for discovering, organising, and getting AI-powered recommendations for the web's finest resources.
            </p>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.slice(0, 4).map(({ name, iconColor, bg, border }) => (
                <Link key={name} to={`/category/${encodeURIComponent(name)}`}>
                  <motion.span
                    whileHover={{ scale: 1.07, y: -2 }}
                    className="inline-block text-xs px-3 py-1.5 rounded-full font-medium cursor-pointer transition-all"
                    style={{ background: bg, color: iconColor, border: `1px solid ${border}` }}
                  >
                    {name}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>

          {/* Browse */}
          <div>
            <FooterHeading>Browse</FooterHeading>
            <ul className="space-y-2.5">
              {BROWSE_LINKS.map(cat => (
                <FooterLink key={cat} to={`/category/${encodeURIComponent(cat)}`}>{cat}</FooterLink>
              ))}
              <FooterLink to="/explore">View all →</FooterLink>
            </ul>
          </div>

          {/* Account */}
          <div>
            <FooterHeading>Account</FooterHeading>
            <ul className="space-y-2.5">
              {ACCOUNT_LINKS.map(({ label, to }) => (
                <FooterLink key={to} to={to}>{label}</FooterLink>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="section-container relative z-10">
        <div className="h-px rounded-full mx-auto"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(196,184,240,0.5), rgba(252,213,190,0.5), transparent)' }} />
      </div>

      {/* ── Premium bottom bar ── */}
      <div className="section-container py-7 relative z-10 flex flex-col items-center justify-center gap-4">

        {/* Main credit pill */}
        <motion.div
          whileHover={{ scale: 1.02, boxShadow: '0 16px 48px rgba(168,85,247,0.18), 0 4px 16px rgba(244,114,182,0.12)' }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl cursor-default select-none"
          style={{
            background: 'rgba(255,255,255,0.72)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(196,184,240,0.40)',
            boxShadow: '0 8px 32px rgba(168,85,247,0.09), 0 2px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)',
          }}
        >
          {/* Left sparkle */}
          <motion.span
            animate={{ rotate: [0, 20, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="text-base"
            style={{ filter: 'drop-shadow(0 0 4px rgba(196,184,240,0.8))' }}
          >
            ✦
          </motion.span>

          {/* Text */}
          <span
            className="text-sm font-semibold tracking-wide"
            style={{
              color: '#7c6fc4',
              letterSpacing: '0.04em',
              fontFamily: "'Inter', 'Poppins', sans-serif",
            }}
          >
            Crafted with care for&nbsp;
            <span style={{ background: 'linear-gradient(135deg,#8b7ec8,#e8784e)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', fontWeight: 700 }}>
              WebNest
            </span>
            &nbsp;·&nbsp;2026
          </span>

          {/* Heart */}
          <HeartIcon />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xs tracking-widest uppercase"
          style={{ color: '#c4b8f0', letterSpacing: '0.14em' }}
        >
          Smart Digital Resource Library
        </motion.p>
      </div>
    </motion.footer>
  )
}
