import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion'
import { MagnifyingGlass, SquaresFour, SignOut, SignIn, List, X, ShieldStar, Compass } from '@phosphor-icons/react'
import WebNestLogo from './WebNestLogo'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

/* ── Magnetic button wrapper ─────────────────────────────── */
function MagneticWrap({ children, strength = 0.28 }) {
  const ref  = useRef(null)
  const x    = useMotionValue(0)
  const y    = useMotionValue(0)
  const sx   = useSpring(x, { stiffness: 200, damping: 18 })
  const sy   = useSpring(y, { stiffness: 200, damping: 18 })

  function onMove(e) {
    const r  = ref.current.getBoundingClientRect()
    const cx = r.left + r.width  / 2
    const cy = r.top  + r.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }
  function onLeave() { x.set(0); y.set(0) }

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </motion.div>
  )
}

export default function Navbar() {
  const { user, logoutUser, isAdmin } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()

  const [scrolled,    setScrolled]    = useState(false)
  const [hidden,      setHidden]      = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocus, setSearchFocus] = useState(false)
  const lastY = useRef(0)

  /* ── Scroll progress bar ── */
  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 16)
      setHidden(y > lastY.current + 2 && y > 100)   // hide on scroll-down
      if (y < lastY.current - 4 || y < 80) setHidden(false) // reveal on scroll-up
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  function handleSearch(e) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  function handleLogout() {
    logoutUser()
    toast.success('See you again! 👋')
    navigate('/')
  }

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: hidden ? -80 : 0, opacity: 1 }}
      transition={{ duration: hidden ? 0.22 : 0.45, ease: hidden ? 'easeIn' : [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-2xl shadow-sm'
          : 'bg-transparent'
      }`}
      style={scrolled ? { borderBottom: '1px solid rgba(196,184,240,0.2)' } : {}}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <motion.div
              whileHover={{ rotate: -10, scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 14 }}
            >
              <WebNestLogo size="sm" />
            </motion.div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-lg text-ink">Web</span>
              <span className="font-display font-bold text-lg gradient-text">Nest</span>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-sm mx-4">
            <motion.div
              animate={{ scale: searchFocus ? 1.02 : 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative w-full"
            >
              <MagnifyingGlass
                weight="bold"
                size={15}
                className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${searchFocus ? 'text-lavender-500' : 'text-ink-faint'}`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocus(true)}
                onBlur={() => setSearchFocus(false)}
                placeholder="Search websites, tools…"
                className="input-pill pl-10 py-2 text-sm w-full transition-all duration-300"
                style={searchFocus ? { boxShadow: '0 0 0 3px rgba(139,126,200,0.15)' } : {}}
              />
            </motion.div>
          </form>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            <MagneticWrap>
              <NavLink to="/explore" label="Explore" icon={<Compass weight="duotone" size={15} />} />
            </MagneticWrap>
            {isAdmin && (
              <MagneticWrap>
                <NavLink to="/admin" label="Admin" icon={<ShieldStar weight="duotone" size={15} />} />
              </MagneticWrap>
            )}
            {user ? (
              <>
                <MagneticWrap>
                  <NavLink to="/dashboard" label="My Library" icon={<SquaresFour weight="duotone" size={15} />} />
                </MagneticWrap>
                <div className="flex items-center gap-2 ml-2">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-default"
                    style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)', boxShadow: '0 2px 10px rgba(139,126,200,0.35)' }}
                  >
                    {user.username?.[0]?.toUpperCase()}
                  </motion.div>
                  <MagneticWrap>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleLogout}
                      className="btn-ghost text-xs flex items-center gap-1"
                    >
                      <SignOut weight="bold" size={14} /> Out
                    </motion.button>
                  </MagneticWrap>
                </div>
              </>
            ) : (
              <>
                <MagneticWrap>
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="btn-ghost flex items-center gap-1.5"
                    >
                      <SignIn weight="bold" size={14} /> Sign in
                    </motion.button>
                  </Link>
                </MagneticWrap>
                <MagneticWrap>
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(139,126,200,0.38)' }}
                      whileTap={{ scale: 0.96 }}
                      className="btn-primary ml-1"
                    >
                      Get Started
                    </motion.button>
                  </Link>
                </MagneticWrap>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-ink-light/20 transition-colors text-ink-muted"
          >
            <AnimatePresence mode="wait">
              {mobileOpen
                ? <motion.div key="x"    initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}><X    weight="bold" size={20} /></motion.div>
                : <motion.div key="list" initial={{ rotate: 90, opacity: 0 }}  animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}><List weight="bold" size={20} /></motion.div>
              }
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(196,184,240,0.2)' }}
          >
            <div className="section-container py-4 space-y-2">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <MagnifyingGlass weight="bold" size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search…"
                    className="input-pill pl-10 py-2.5 text-sm w-full"
                  />
                </div>
              </form>
              <MobileLink to="/explore"   label="Explore"    />
              {isAdmin && <MobileLink to="/admin"     label="Admin Panel" />}
              {user ? (
                <>
                  <MobileLink to="/dashboard" label="My Library" />
                  <button onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-ink-muted hover:bg-cream text-sm transition-colors">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <MobileLink to="/login"    label="Sign In"    />
                  <MobileLink to="/register" label="Get Started" />
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progressScaleX, transformOrigin: '0%', background: 'linear-gradient(90deg, #8b7ec8, #c47cc8, #e8784e)' }}
        className="absolute bottom-0 left-0 right-0 h-[2px]"
      />
    </motion.nav>
  )
}

function NavLink({ to, label, icon }) {
  const { pathname } = useLocation()
  const active = pathname === to || (to === '/explore' && pathname === '/explore')
  return (
    <Link to={to}>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
          active ? 'text-lavender-700' : 'text-ink-muted hover:text-ink'
        }`}
      >
        {active && (
          <motion.div
            layoutId="nav-highlight"
            className="absolute inset-0 rounded-full bg-lavender-100"
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-1.5">{icon}{label}</span>
      </motion.button>
    </Link>
  )
}

function MobileLink({ to, label }) {
  return (
    <Link to={to}
      className="block px-4 py-2.5 rounded-xl text-ink-muted hover:bg-lavender-50 hover:text-lavender-700 text-sm transition-colors font-medium">
      {label}
    </Link>
  )
}
