import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, LogOut, BookOpen, Layout, Search,
  ChevronRight, Plus, TrendingUp, Star,
} from 'lucide-react'
import { BookmarkSimple, SquaresFour, Compass, Fire } from '@phosphor-icons/react'
import { getUserBookmarks, getWebsiteById, getRecommendations } from '../api/api'
import { useAuth } from '../context/AuthContext'
import WebsiteCard from '../components/WebsiteCard'
import { GridSkeleton, PageLoader } from '../components/LoadingSkeleton'
import { CATEGORIES } from '../constants/categories'
import CountUp from '../components/CountUp'
import toast from 'react-hot-toast'

/* ── helpers ─────────────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function getDomain(url) {
  try { return new URL(url?.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '') }
  catch { return '' }
}

/* ── Favicon with fallback ───────────────────────────────── */
function SiteFavicon({ url, name, meta, size = 9 }) {
  const domain = getDomain(url)
  const [failed, setFailed] = useState(!domain)
  return failed || !domain
    ? <span className={`text-xs font-black`} style={{ color: meta?.iconColor }}>{name?.[0]}</span>
    : <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`} alt=""
        className={`w-${size} h-${size} object-contain`} onError={() => setFailed(true)} />
}

/* ── Gradient stat card (Taxr-style) ─────────────────────── */
function GradCard({ icon, label, value, sub, gradient, iconBg, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="relative rounded-[28px] p-6 overflow-hidden cursor-default flex-shrink-0"
      style={{
        background: gradient,
        minWidth: 180, minHeight: 210,
        boxShadow: '0 24px 64px -12px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.18)',
      }}
    >
      {/* gloss */}
      <div className="absolute inset-0 pointer-events-none rounded-[28px]"
        style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, transparent 55%)' }} />
      {/* inner glow */}
      <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.14)', filter: 'blur(28px)' }} />
      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full pointer-events-none"
        style={{ background: 'rgba(0,0,0,0.06)', filter: 'blur(20px)' }} />

      {/* icon */}
      <div className="relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center mb-8"
        style={{ background: iconBg || 'rgba(255,255,255,0.22)', backdropFilter: 'blur(8px)' }}>
        {icon}
      </div>

      <div className="relative z-10">
        <p className="text-white/65 text-xs font-semibold uppercase tracking-wide mb-1.5">{label}</p>
        <p className="text-white text-4xl font-black font-display leading-none mb-1">
          {typeof value === 'number' ? <CountUp target={value} /> : value}
        </p>
        {sub && <p className="text-white/50 text-xs mt-1">{sub}</p>}
      </div>
    </motion.div>
  )
}

/* ── Analytics bar ───────────────────────────────────────── */
function ABar({ cat, count, max, i }) {
  const meta = CATEGORIES.find(c => c.name === cat)
  const Icon = meta?.icon
  const pct  = Math.round((count / max) * 100)
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + i * 0.06 }}
      className="flex items-center gap-3 group"
    >
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: meta?.bg }}>
        {Icon && <Icon weight="duotone" size={15} color={meta?.iconColor} />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-gray-600 truncate">{cat}</span>
          <span className="text-xs font-bold text-gray-400 ml-2 flex-shrink-0">{count}</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.9, delay: 0.4 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${meta?.iconColor}, ${meta?.iconBg})` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

/* ── Bookmark list row ───────────────────────────────────── */
function BRow({ w, i }) {
  const meta = CATEGORIES.find(c => c.name === w.category) || CATEGORIES[0]
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.05 }}
    >
      <Link to={`/website/${w.id}`}>
        <motion.div
          whileHover={{ x: 3, backgroundColor: 'rgba(139,126,200,0.05)' }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-colors group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0"
            style={{ background: meta.bg }}>
            <SiteFavicon url={w.url} name={w.name} meta={meta} size={5} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate group-hover:text-violet-600 transition-colors">{w.name}</p>
            <p className="text-xs text-gray-400 truncate">{w.description?.slice(0, 38)}{w.description?.length > 38 ? '…' : ''}</p>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold flex-shrink-0"
            style={{ background: meta.bg, color: meta.text }}>
            {w.category}
          </span>
        </motion.div>
      </Link>
    </motion.div>
  )
}

/* ── AI pick mini card ───────────────────────────────────── */
function PickCard({ w, i }) {
  const meta = CATEGORIES.find(c => c.name === w.category) || CATEGORIES[0]
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + i * 0.07 }}
      whileHover={{ y: -5 }}
      className="flex-shrink-0 w-38"
    >
      <Link to={`/website/${w.id}`}>
        <div className="w-36 rounded-2xl p-3.5"
          style={{
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(12px)',
            border: `1.5px solid ${meta.border}`,
            boxShadow: `0 4px 20px ${meta.iconColor}12`,
          }}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 overflow-hidden" style={{ background: meta.bg }}>
            <SiteFavicon url={w.url} name={w.name} meta={meta} size={5} />
          </div>
          <p className="text-xs font-bold text-gray-800 truncate mb-1">{w.name}</p>
          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{w.description?.slice(0, 45)}</p>
          <div className="mt-2 flex gap-0.5">
            {[1,2,3,4,5].map(s => <Star key={s} className={`w-2.5 h-2.5 ${s <= Math.round(w.averageRating || 4) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />)}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

/* ── Glass panel ─────────────────────────────────────────── */
function Glass({ children, className = '', style = {}, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
      className={`rounded-3xl ${className}`}
      style={{
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.95)',
        boxShadow: '0 8px 40px rgba(139,126,200,0.07), 0 1px 0 rgba(255,255,255,0.8) inset',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════ */
export default function Dashboard() {
  const { user, logoutUser, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [bookmarks,    setBookmarks]    = useState([])
  const [recs,         setRecs]         = useState([])
  const [tab,          setTab]          = useState('overview')
  const [loading,      setLoading]      = useState(true)
  const [loadingRec,   setLoadingRec]   = useState(false)
  const [sidebarOpen,  setSidebarOpen]  = useState(false)
  const [searchQuery,  setSearchQuery]  = useState('')

  useEffect(() => { if (!authLoading && !user) navigate('/login') }, [user, authLoading])
  useEffect(() => { if (user) { loadBookmarks(); loadRecs() } }, [user])

  async function loadBookmarks() {
    setLoading(true)
    try {
      const r = await getUserBookmarks(user.id)
      const ws = await Promise.all(r.data.map(bm => getWebsiteById(bm.websiteId).then(x => x.data).catch(() => null)))
      setBookmarks(ws.filter(Boolean))
    } finally { setLoading(false) }
  }

  async function loadRecs() {
    setLoadingRec(true)
    try { const r = await getRecommendations(user.id); setRecs(r.data) }
    finally { setLoadingRec(false) }
  }

  function handleLogout() { logoutUser(); toast('See you again! 👋'); navigate('/') }

  if (authLoading) return <PageLoader />
  if (!user)       return null

  const catBreak  = bookmarks.reduce((a, w) => ({ ...a, [w.category]: (a[w.category] || 0) + 1 }), {})
  const catSorted = Object.entries(catBreak).sort(([, a], [, b]) => b - a)
  const maxCat    = catSorted[0]?.[1] || 1
  const filtered  = searchQuery
    ? bookmarks.filter(w => w.name?.toLowerCase().includes(searchQuery.toLowerCase()) || w.category?.toLowerCase().includes(searchQuery.toLowerCase()))
    : bookmarks

  const NAV = [
    { id: 'overview', label: 'Overview',   LIcon: Layout,    PIcon: null },
    { id: 'library',  label: 'My Library', LIcon: BookOpen,  PIcon: null, count: bookmarks.length },
    { id: 'explore',  label: 'Explore',    LIcon: null,      PIcon: Compass, to: '/explore' },
    { id: 'foryou',   label: 'For You',    LIcon: Sparkles,  PIcon: null },
  ]

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'linear-gradient(135deg, #f5f0ff 0%, #fdf9ff 40%, #fff5f8 70%, #f0f5ff 100%)' }}>

      {/* ══════════ SIDEBAR ════════════════════════════════════ */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden" />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : undefined }}
        className="hidden lg:flex flex-col w-[260px] flex-shrink-0 h-screen relative"
        style={{
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(28px)',
          borderRight: '1px solid rgba(255,255,255,0.85)',
          boxShadow: '4px 0 48px rgba(139,126,200,0.08)',
        }}
      >
        {/* Logo */}
        <div className="px-6 pt-7 pb-5">
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: -8, scale: 1.1 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)' }}
            >W</motion.div>
            <div>
              <span className="font-display font-bold text-[17px] text-gray-800">Web</span>
              <span className="font-display font-bold text-[17px]" style={{ background: 'linear-gradient(135deg,#8b7ec8,#e8784e)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Nest</span>
            </div>
          </Link>
        </div>

        {/* Profile card */}
        <div className="mx-4 mb-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="p-4 rounded-2xl relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f0ebff 0%, #fff5f0 100%)', border: '1px solid #eeebfc' }}
          >
            <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-40"
              style={{ background: 'linear-gradient(135deg, #c4b8f0, #fcd5be)' }} />
            <div className="flex items-center gap-3 relative z-10">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black text-base flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)', boxShadow: '0 4px 14px rgba(139,126,200,0.4)' }}>
                  {user.username[0].toUpperCase()}
                </div>
                <motion.span animate={{ scale:[1,1.3,1] }} transition={{ duration:2, repeat:Infinity }}
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm text-gray-800 truncate">{user.username}</p>
                <p className="text-xs text-gray-400">{user.role}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Search */}
        <div className="px-4 mb-5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search library…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-white/80 border border-gray-100/80 focus:outline-none focus:border-violet-300 focus:bg-white transition-all placeholder-gray-400"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            />
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Menu</p>
          {NAV.map(({ id, label, LIcon, PIcon, to, count }) => {
            const active = tab === id && !to
            return (
              <motion.button
                key={id}
                onClick={() => to ? navigate(to) : setTab(id)}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-colors text-left relative overflow-hidden"
                style={active
                  ? { color: '#7261b0' }
                  : { color: '#6b7280' }
                }
              >
                {active && (
                  <motion.div layoutId="nav-active" className="absolute inset-0 rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, #eeebfc, #fff5f0)' }}
                    transition={{ type:'spring', stiffness:300, damping:30 }} />
                )}
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 relative z-10"
                  style={active
                    ? { background: 'linear-gradient(135deg,#8b7ec8,#b07cc8)', boxShadow:'0 4px 12px rgba(139,126,200,0.38)' }
                    : { background: 'rgba(243,244,246,0.8)' }
                  }
                >
                  {LIcon && <LIcon className="w-4 h-4" style={{ color: active ? 'white' : '#9ca3af' }} />}
                  {PIcon && <PIcon weight="duotone" size={16} color={active ? 'white' : '#9ca3af'} />}
                </div>
                <span className="relative z-10">{label}</span>
                {count > 0 && (
                  <span className="ml-auto relative z-10 text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ background: active ? '#ddd7f8' : '#f3f4f6', color: active ? '#7261b0' : '#9ca3af' }}>
                    {count}
                  </span>
                )}
              </motion.button>
            )
          })}

          {/* Category shortcuts */}
          <div className="pt-5">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Categories</p>
            {CATEGORIES.slice(0, 5).map(({ name, icon: Icon, iconColor, bg, text, border }, i) => (
              <motion.div key={name} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay: 0.05*i }}>
                <Link to={`/category/${encodeURIComponent(name)}`}>
                  <motion.div whileHover={{ x:3 }}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: bg }}>
                      <Icon weight="duotone" size={13} color={iconColor} />
                    </div>
                    <span className="truncate text-xs">{name}</span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
            <Link to="/explore">
              <motion.div whileHover={{ x:3 }}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                style={{ color: '#8b7ec8' }}>
                <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-lavender-50">
                  <ChevronRight className="w-3.5 h-3.5" style={{ color:'#8b7ec8' }} />
                </div>
                View all categories
              </motion.div>
            </Link>
          </div>
        </nav>

        {/* Sign out */}
        <div className="p-4 border-t border-gray-100/70">
          <motion.button
            whileHover={{ x:2 }}
            whileTap={{ scale:0.97 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium text-gray-400 hover:text-red-500 hover:bg-red-50/60 transition-all"
          >
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gray-100">
              <LogOut className="w-4 h-4" />
            </div>
            Sign Out
          </motion.button>
        </div>
      </motion.aside>

      {/* ══════════ MAIN ═══════════════════════════════════════ */}
      <main className="flex-1 overflow-y-auto min-w-0 flex flex-col">

        {/* ── Top bar ── */}
        <div className="sticky top-0 z-20 px-5 py-3.5 flex items-center gap-3 flex-shrink-0"
          style={{ background:'rgba(245,240,255,0.82)', backdropFilter:'blur(24px)', borderBottom:'1px solid rgba(255,255,255,0.7)' }}>

          {/* Mobile hamburger */}
          <button onClick={() => setSidebarOpen(s => !s)}
            className="lg:hidden p-2 rounded-xl hover:bg-white/60 transition-colors flex-shrink-0">
            <div className="space-y-1">
              <div className="w-5 h-0.5 bg-gray-500 rounded" />
              <div className="w-5 h-0.5 bg-gray-500 rounded" />
              <div className="w-5 h-0.5 bg-gray-500 rounded" />
            </div>
          </button>

          {/* Tab pills */}
          <div className="flex items-center gap-1 p-1 rounded-2xl border border-white/80"
            style={{ background:'rgba(255,255,255,0.7)', backdropFilter:'blur(12px)', boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }}>
            {[
              { id:'overview', label:'Overview'   },
              { id:'library',  label:'My Library' },
              { id:'foryou',   label:'For You ✨' },
            ].map(({ id, label }) => (
              <motion.button
                key={id}
                onClick={() => setTab(id)}
                whileHover={{ scale:1.03 }}
                whileTap={{ scale:0.97 }}
                className="relative px-4 py-1.5 rounded-xl text-sm font-semibold transition-all"
                style={tab===id ? { color:'white' } : { color:'#6b7280' }}
              >
                {tab===id && (
                  <motion.div layoutId="top-pill" className="absolute inset-0 rounded-xl"
                    style={{ background:'linear-gradient(135deg,#8b7ec8,#b07cc8)', boxShadow:'0 4px 14px rgba(139,126,200,0.4)' }}
                    transition={{ type:'spring', stiffness:320, damping:28 }} />
                )}
                <span className="relative z-10">{label}</span>
              </motion.button>
            ))}
          </div>

          {/* Right */}
          <div className="ml-auto flex items-center gap-2">
            <Link to="/explore">
              <motion.button
                whileHover={{ scale:1.05 }}
                whileTap={{ scale:0.95 }}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white"
                style={{ background:'linear-gradient(135deg,#8b7ec8,#e8784e)', boxShadow:'0 4px 16px rgba(139,126,200,0.38)' }}
              >
                <Plus className="w-3.5 h-3.5" /> Explore
              </motion.button>
            </Link>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="flex-1 p-5 md:p-7">
          <AnimatePresence mode="wait">

            {/* ══ OVERVIEW ══════════════════════════════════════ */}
            {tab === 'overview' && (
              <motion.div key="ov" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="space-y-6">

                {/* Greeting */}
                <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}>
                  <h1 className="font-display text-3xl font-black text-gray-800">
                    {getGreeting()},{' '}
                    <span style={{ background:'linear-gradient(135deg,#8b7ec8,#e8784e)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                      {user.username}
                    </span>{' '}👋
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">Welcome back to your personal web library.</p>
                </motion.div>

                {/* Gradient cards row */}
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                  <GradCard
                    icon={<BookmarkSimple weight="fill" size={20} color="white" />}
                    label="Saved Sites"
                    value={bookmarks.length}
                    sub="in your library"
                    gradient="linear-gradient(155deg, #f472b6 0%, #a855f7 50%, #818cf8 100%)"
                    delay={0.08}
                  />
                  <GradCard
                    icon={<SquaresFour weight="fill" size={20} color="white" />}
                    label="Categories"
                    value={Object.keys(catBreak).length}
                    sub="interests tracked"
                    gradient="linear-gradient(155deg, #a855f7 0%, #6366f1 50%, #4f46e5 100%)"
                    delay={0.15}
                  />
                  <GradCard
                    icon={<Sparkles className="w-5 h-5 text-white" />}
                    label="AI Picks"
                    value={recs.length}
                    sub="personalised for you"
                    gradient="linear-gradient(155deg, #6366f1 0%, #06b6d4 50%, #34d399 100%)"
                    iconBg="rgba(255,255,255,0.2)"
                    delay={0.22}
                  />
                  <GradCard
                    icon={<Fire weight="fill" size={20} color="white" />}
                    label="Trending"
                    value="Live"
                    sub="explore what's hot"
                    gradient="linear-gradient(155deg, #fb923c 0%, #f43f5e 50%, #e11d48 100%)"
                    delay={0.29}
                  />
                </div>

                {/* Two-column section */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

                  {/* Analytics glass card */}
                  <Glass className="lg:col-span-3 p-6" delay={0.28}>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-gray-800 text-base">Reading Map</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Bookmarks by category</p>
                      </div>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                        style={{ background:'linear-gradient(135deg,#f0ebff,#fff5f0)' }}>📊</div>
                    </div>

                    {catSorted.length === 0 ? (
                      <div className="text-center py-10">
                        <div className="text-4xl mb-3 opacity-40">📂</div>
                        <p className="text-gray-400 text-sm">Bookmark websites to see your reading map</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {catSorted.slice(0, 6).map(([cat, count], i) => (
                          <ABar key={cat} cat={cat} count={count} max={maxCat} i={i} />
                        ))}
                      </div>
                    )}
                  </Glass>

                  {/* Recent saves glass card */}
                  <Glass className="lg:col-span-2 p-5" delay={0.34}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-800 text-base">Recent Saves</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Latest bookmarks</p>
                      </div>
                      <motion.button
                        whileHover={{ scale:1.04 }}
                        onClick={() => setTab('library')}
                        className="text-xs font-bold flex items-center gap-1 px-3 py-1.5 rounded-full"
                        style={{ background:'#eeebfc', color:'#7261b0' }}
                      >
                        All <ChevronRight className="w-3 h-3" />
                      </motion.button>
                    </div>

                    {loading ? (
                      <div className="space-y-3 animate-pulse">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="flex gap-3 items-center">
                            <div className="w-9 h-9 rounded-xl bg-gray-100 flex-shrink-0" />
                            <div className="flex-1 space-y-2">
                              <div className="h-2.5 bg-gray-100 rounded w-2/3" />
                              <div className="h-2 bg-gray-50 rounded w-1/2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : bookmarks.length === 0 ? (
                      <div className="text-center py-10">
                        <motion.div animate={{ y:[0,-6,0] }} transition={{ duration:3, repeat:Infinity }} className="text-3xl mb-2">🗂️</motion.div>
                        <p className="text-gray-400 text-sm">No bookmarks yet</p>
                      </div>
                    ) : (
                      <div className="space-y-0.5">
                        {bookmarks.slice(0, 5).map((w, i) => <BRow key={w.id} w={w} i={i} />)}
                      </div>
                    )}
                  </Glass>
                </div>

                {/* AI Picks strip */}
                {recs.length > 0 && (
                  <Glass className="p-6" delay={0.4}>
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-violet-500" /> AI Picks For You
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">Personalised based on your bookmarks</p>
                      </div>
                      <motion.button
                        whileHover={{ scale:1.04 }}
                        onClick={() => setTab('foryou')}
                        className="text-xs font-bold flex items-center gap-1 px-3 py-1.5 rounded-full"
                        style={{ background:'#eeebfc', color:'#7261b0' }}
                      >
                        See all <ChevronRight className="w-3 h-3" />
                      </motion.button>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                      {recs.slice(0, 6).map((w, i) => <PickCard key={w.id} w={w} i={i} />)}
                    </div>
                  </Glass>
                )}
              </motion.div>
            )}

            {/* ══ LIBRARY ═══════════════════════════════════════ */}
            {tab === 'library' && (
              <motion.div key="lib" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="space-y-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h1 className="font-display text-2xl font-black text-gray-800">My Library</h1>
                    <p className="text-gray-400 text-sm mt-0.5">{bookmarks.length} saved websites</p>
                  </div>
                </div>

                {loading ? <GridSkeleton count={8} /> : filtered.length === 0 ? (
                  <Glass className="p-20 text-center" delay={0}>
                    <motion.div animate={{ y:[0,-8,0] }} transition={{ duration:3, repeat:Infinity }} className="text-5xl mb-4">
                      {searchQuery ? '🔍' : '🗂️'}
                    </motion.div>
                    <p className="text-gray-700 font-semibold text-lg mb-2">{searchQuery ? 'Nothing found' : 'Library is empty'}</p>
                    <p className="text-gray-400 text-sm mb-6">{searchQuery ? `No results for "${searchQuery}"` : 'Start bookmarking websites to build your library.'}</p>
                    {!searchQuery && <Link to="/explore"><button className="btn-primary">Browse Websites</button></Link>}
                  </Glass>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filtered.map((w, i) => (
                      <motion.div key={w.id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.04 }}>
                        <WebsiteCard website={w} initialBookmarked onBookmarkChange={loadBookmarks} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* ══ FOR YOU ═══════════════════════════════════════ */}
            {tab === 'foryou' && (
              <motion.div key="fy" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="space-y-6">
                <div>
                  <h1 className="font-display text-2xl font-black text-gray-800">For You ✨</h1>
                  <p className="text-gray-400 text-sm mt-0.5">AI-personalised picks based on your bookmarks</p>
                </div>

                {loadingRec ? <GridSkeleton count={8} /> : recs.length === 0 ? (
                  <Glass className="p-20 text-center" delay={0}>
                    <motion.div animate={{ rotate:[0,15,-10,0], scale:[1,1.1,1] }} transition={{ duration:4, repeat:Infinity }} className="text-5xl mb-4">✨</motion.div>
                    <p className="text-gray-700 font-semibold text-lg mb-2">No picks yet</p>
                    <p className="text-gray-400 text-sm mb-6">Bookmark more websites to unlock personalised AI recommendations.</p>
                    <Link to="/explore"><button className="btn-primary">Explore More</button></Link>
                  </Glass>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {recs.map((w, i) => (
                      <motion.div key={w.id} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.04 }}>
                        <WebsiteCard website={w} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
