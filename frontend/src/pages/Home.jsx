import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { Search, ArrowRight, Sparkles } from 'lucide-react'
import { getTrendingWebsites, getRecommendations } from '../api/api'
import { useAuth } from '../context/AuthContext'
import WebsiteCard from '../components/WebsiteCard'
import CategoryCard from '../components/CategoryCard'
import { CATEGORIES } from '../constants/categories'
import { GridSkeleton } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'
import CountUp from '../components/CountUp'
import ParticleField from '../components/ParticleField'
import { AnimatedSection, StaggerGrid, StaggerItem, SplitHeading } from '../components/AnimatedSection'

/* ── Cycling words ───────────────────────────────────────── */
const WORDS = ['Discover', 'Explore', 'Collect', 'Organise', 'Curate']

function CyclingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % WORDS.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={i}
        initial={{ y: 36, opacity: 0, filter: 'blur(6px)' }}
        animate={{ y: 0,  opacity: 1, filter: 'blur(0px)' }}
        exit={{   y: -36, opacity: 0, filter: 'blur(6px)' }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block gradient-text"
      >
        {WORDS[i]}
      </motion.span>
    </AnimatePresence>
  )
}

/* ── Section header ──────────────────────────────────────── */
function SectionHead({ icon, title, subtitle, to, toLbl }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-end justify-between mb-7"
    >
      <div>
        <div className="flex items-center gap-2 mb-1">
          <motion.span
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
            className="text-xl select-none"
          >{icon}</motion.span>
          <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
        </div>
        {subtitle && <p className="text-ink-muted text-sm">{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="flex items-center gap-1 text-sm text-lavender-600 hover:text-lavender-700 font-medium transition-colors group">
          {toLbl}
          <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.span>
        </Link>
      )}
    </motion.div>
  )
}

/* ── Aurora mesh background ──────────────────────────────── */
function AuroraMesh() {
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(50)
  const sx = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const sy = useSpring(mouseY, { stiffness: 40, damping: 20 })

  function onMove(e) {
    mouseX.set((e.clientX / window.innerWidth)  * 100)
    mouseY.set((e.clientY / window.innerHeight) * 100)
  }

  const bg = useTransform([sx, sy], ([x, y]) =>
    `radial-gradient(ellipse 80% 60% at ${x}% ${y}%, rgba(196,184,240,0.35) 0%, transparent 65%),
     radial-gradient(ellipse 60% 50% at ${100 - x}% ${100 - y}%, rgba(252,213,190,0.28) 0%, transparent 65%),
     radial-gradient(ellipse 50% 40% at 50% 50%, rgba(196,220,252,0.20) 0%, transparent 70%)`
  )

  return (
    <motion.div
      onMouseMove={onMove}
      className="absolute inset-0 pointer-events-none"
      style={{ background: bg }}
    />
  )
}

/* ══════════════════════════════════════════════════════════ */
export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const heroRef  = useRef(null)

  const [search,       setSearch]       = useState('')
  const [trending,     setTrending]     = useState([])
  const [recommended,  setRecommended]  = useState([])
  const [loadingTrend, setLoadingTrend] = useState(true)
  const [loadingRec,   setLoadingRec]   = useState(false)
  const [searchFocus,  setSearchFocus]  = useState(false)

  /* Parallax on scroll */
  const { scrollY } = useScroll()
  const blobY1 = useTransform(scrollY, [0, 600], [0,  -80])
  const blobY2 = useTransform(scrollY, [0, 600], [0, -120])
  const heroY  = useTransform(scrollY, [0, 600], [0,   60])

  useEffect(() => {
    getTrendingWebsites().then(r => setTrending(r.data)).finally(() => setLoadingTrend(false))
  }, [])

  useEffect(() => {
    if (!user) return
    setLoadingRec(true)
    getRecommendations(user.id).then(r => setRecommended(r.data)).finally(() => setLoadingRec(false))
  }, [user])

  function handleSearch(e) {
    e.preventDefault()
    if (search.trim()) navigate(`/search?q=${encodeURIComponent(search.trim())}`)
  }

  return (
    <PageTransition>

      {/* ════════════════════ HERO ════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{ background: 'linear-gradient(160deg, #f5f0ff 0%, #fff8f4 40%, #f0f6ff 70%, #f0fff8 100%)' }}
      >
        {/* Aurora mesh — mouse-tracking gradient */}
        <AuroraMesh />

        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
          style={{ backgroundImage: 'radial-gradient(#8b7ec8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Canvas particles */}
        <ParticleField count={35} opacity={0.7} />

        {/* Parallax blobs */}
        <motion.div style={{ y: blobY1 }} className="absolute inset-0 pointer-events-none">
          <div className="blob blob-lavender w-[520px] h-[520px] -top-40 -left-40 opacity-55" />
          <div className="blob blob-sky      w-[240px] h-[240px] top-1/3 right-1/4 opacity-25" style={{ animationDelay: '-3s' }} />
        </motion.div>
        <motion.div style={{ y: blobY2 }} className="absolute inset-0 pointer-events-none">
          <div className="blob blob-peach w-[420px] h-[420px] -bottom-28 -right-28 opacity-45" style={{ animationDelay: '-6s' }} />
          <div className="blob blob-sage  w-[280px] h-[280px] bottom-1/4 left-1/4 opacity-25"  style={{ animationDelay: '-12s' }} />
        </motion.div>

        {/* Content — slight parallax upward */}
        <motion.div style={{ y: heroY }} className="relative z-10 text-center px-4 max-w-3xl mx-auto">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-semibold bg-white/75 backdrop-blur-sm border border-lavender-200/60 text-lavender-700"
            style={{ boxShadow: '0 4px 20px rgba(139,126,200,0.15)' }}
          >
            <motion.span
              animate={{ rotate: [0, 18, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              className="text-base"
            >✨</motion.span>
            Your smart digital reading nook
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-display text-5xl sm:text-6xl md:text-7xl text-ink mb-5 leading-[1.1]"
          >
            <CyclingWord />
            <br />
            <span className="italic opacity-90">the web's finest</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-ink-muted text-lg sm:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
          >
            A curated library of 110+ websites across 10 categories — bookmark favourites, leave reviews, and get personalised picks.
          </motion.p>

          {/* Search bar */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            className="flex gap-2 max-w-lg mx-auto mb-9"
          >
            <motion.div
              animate={{ scale: searchFocus ? 1.02 : 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative flex-1"
            >
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${searchFocus ? 'text-lavender-500' : 'text-ink-faint'}`} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                onFocus={() => setSearchFocus(true)}
                onBlur={() => setSearchFocus(false)}
                placeholder="Search tools, resources, websites…"
                className="input-pill pl-11 py-3.5 text-sm w-full transition-all duration-300"
                style={searchFocus ? { boxShadow: '0 0 0 3px rgba(139,126,200,0.18), 0 4px 20px rgba(139,126,200,0.12)' } : {}}
              />
            </motion.div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(139,126,200,0.4)' }}
              whileTap={{ scale: 0.96 }}
              className="btn-primary px-7 py-3.5 text-sm font-bold"
            >
              Search
            </motion.button>
          </motion.form>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap gap-2.5 justify-center"
          >
            {[
              { label: '🤖 AI Tools',     to: '/category/AI Tools' },
              { label: '💻 Dev Tools',    to: '/category/Developer Tools' },
              { label: '📚 Study',        to: '/category/Study' },
              { label: '🎨 Design Tools', to: '/category/Design Tools' },
            ].map(({ label, to }, i) => (
              <Link key={to} to={to}>
                <motion.button
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65 + i * 0.07 }}
                  whileHover={{ scale: 1.07, y: -3, boxShadow: '0 8px 20px rgba(139,126,200,0.18)' }}
                  whileTap={{ scale: 0.97 }}
                  className="text-sm px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm text-ink-muted border border-ink-light/40 transition-all"
                >
                  {label}
                </motion.button>
              </Link>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating category pills — desktop */}
        {[
          { emoji: '🤖', label: 'AI Tools',    style: { left: '4%',  top: '30%' }, delay: 0.9, dur: 3.1 },
          { emoji: '🎨', label: 'Design',      style: { left: '3%',  top: '62%' }, delay: 1.1, dur: 3.8 },
          { emoji: '💻', label: 'Dev Tools',   style: { right: '4%', top: '28%' }, delay: 1.0, dur: 3.3 },
          { emoji: '📚', label: 'Study',       style: { right: '3%', top: '60%' }, delay: 1.2, dur: 2.9 },
          { emoji: '🎮', label: 'Games',       style: { left: '7%',  top: '47%' }, delay: 1.4, dur: 3.6 },
        ].map(({ emoji, label, style, delay, dur }, i) => (
          <motion.div
            key={label}
            className="absolute hidden lg:block z-10"
            style={style}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
              className="flex items-center gap-2 bg-white/80 backdrop-blur-md rounded-full px-3.5 py-2 shadow-md border border-white/60 text-xs font-semibold text-ink-muted select-none"
              style={{ boxShadow: '0 8px 24px rgba(139,126,200,0.14)' }}
            >
              <span className="text-base">{emoji}</span>
              <span>{label}</span>
            </motion.div>
          </motion.div>
        ))}

        {/* Scroll nudge */}
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-35"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-lavender-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-lavender-400" />
        </motion.div>
      </section>

      <div className="section-container pb-20 relative z-10">

        {/* ── Stats ── */}
        <StaggerGrid className="grid grid-cols-3 gap-4 -mt-8 mb-20">
          {[
            { label: 'Websites',   target: 110, suffix: '+', emoji: '🌐' },
            { label: 'Categories', target: 10,  suffix: '',  emoji: '📂' },
            { label: 'Curated',    target: 100, suffix: '%', emoji: '✨' },
          ].map(({ label, target, suffix, emoji }) => (
            <StaggerItem key={label}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(139,126,200,0.14)' }}
                className="bg-white rounded-2xl p-5 text-center shadow-soft border border-ink-light/20 transition-all duration-300"
              >
                <div className="text-2xl mb-1">{emoji}</div>
                <div className="font-display text-2xl font-bold gradient-text">
                  <CountUp target={target} suffix={suffix} />
                </div>
                <div className="text-ink-muted text-xs mt-0.5">{label}</div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* ── How It Works ── */}
        <AnimatedSection className="mb-20">
          <div
            className="rounded-3xl px-8 py-12 overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #f0ebff, #fff5f0, #f0f8ff)', border: '1.5px solid rgba(196,184,240,0.3)' }}
          >
            <div className="blob blob-lavender w-48 h-48 -top-16 -left-16 opacity-40" />
            <div className="blob blob-peach    w-40 h-40 -bottom-12 -right-8 opacity-30" style={{ animationDelay: '-6s' }} />

            <div className="relative z-10 text-center mb-10">
              <h2 className="font-display text-2xl font-bold text-ink mb-2">How it works ✨</h2>
              <p className="text-ink-muted text-sm">Your smart library in 3 simple steps</p>
            </div>

            <div className="hidden md:block absolute top-[4.5rem] left-[calc(33%-1.5rem)] right-[calc(33%-1.5rem)] h-px"
              style={{ background: 'linear-gradient(to right, #ddd7f8, #fcd5be, #ddd7f8)' }} />

            <StaggerGrid className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: '🔍', title: 'Browse',   desc: 'Explore 110+ curated websites across 10 categories.' },
                { icon: '🔖', title: 'Bookmark', desc: 'Save favourites to your personal library instantly.' },
                { icon: '🧠', title: 'Discover', desc: 'AI-powered recommendations tailored to your taste.' },
              ].map(({ icon, title, desc }, i) => (
                <StaggerItem key={title}>
                  <div className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: [-3, 3, 0], y: -4 }}
                      transition={{ duration: 0.35 }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-soft border border-ink-light/20 text-2xl mb-4 relative"
                    >
                      {icon}
                      <span
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)' }}
                      >{i + 1}</span>
                    </motion.div>
                    <h3 className="font-bold text-ink mb-1 text-sm">{title}</h3>
                    <p className="text-ink-muted text-xs leading-relaxed">{desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </AnimatedSection>

        {/* ── Categories ── */}
        <section className="mb-20">
          <SectionHead icon="📚" title="Browse the Shelves" subtitle="Pick a category and explore curated resources" />
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CATEGORIES.map(cat => (
              <StaggerItem key={cat.name}>
                <CategoryCard category={cat.name} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* ── Trending ── */}
        <section className="mb-20">
          <SectionHead
            icon="🔥"
            title="Trending This Week"
            subtitle="Most visited and bookmarked by the community"
            to="/explore"
            toLbl="View all"
          />
          {loadingTrend ? <GridSkeleton count={8} /> : (
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trending.slice(0, 8).map((w, i) => (
                <StaggerItem key={w.id}>
                  <WebsiteCard website={w} badge={i < 3 ? 'Trending' : undefined} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </section>

        {/* ── New Additions ── */}
        <section className="mb-20">
          <SectionHead icon="✨" title="New Additions" subtitle="Recently added to the library" />
          {loadingTrend ? <GridSkeleton count={4} /> : (
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trending.slice(8, 12).map(w => (
                <StaggerItem key={w.id}>
                  <WebsiteCard website={w} badge="New" />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </section>

        {/* ── Personalised ── */}
        {user && (
          <section className="mb-20">
            <SectionHead icon="💜" title="Picked For You" subtitle="Based on your bookmarks and preferences" />
            {loadingRec ? <GridSkeleton count={4} /> : recommended.length > 0 ? (
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {recommended.slice(0, 8).map(w => (
                  <StaggerItem key={w.id}>
                    <WebsiteCard website={w} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            ) : (
              <AnimatedSection>
                <div className="bg-lavender-50 rounded-3xl p-12 text-center border border-lavender-100">
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-4xl mb-3">📖</motion.div>
                  <p className="text-ink-muted text-sm mb-4">Bookmark a few websites to unlock personalised picks</p>
                  <Link to="/category/AI Tools">
                    <motion.button whileHover={{ scale: 1.04 }} className="btn-primary">Explore AI Tools</motion.button>
                  </Link>
                </div>
              </AnimatedSection>
            )}
          </section>
        )}

        {/* ── CTA (logged out) ── */}
        {!user && (
          <AnimatedSection className="mb-8">
            <motion.div
              whileHover={{ boxShadow: '0 32px 80px rgba(139,126,200,0.16)' }}
              className="relative rounded-3xl overflow-hidden transition-all duration-500"
              style={{ background: 'linear-gradient(135deg, #f8f6ff 0%, #fff7f3 100%)', border: '1.5px solid #ddd7f8' }}
            >
              <div className="blob blob-lavender w-64 h-64 -top-20 -left-20 opacity-50" />
              <div className="blob blob-peach    w-48 h-48 -bottom-16 -right-8 opacity-40" style={{ animationDelay: '-5s' }} />
              <div className="relative z-10 p-12 text-center">
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 8, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-4xl mb-4"
                >🏛️</motion.div>
                <h2 className="font-display text-3xl font-bold text-ink mb-3">Build Your Personal Library</h2>
                <p className="text-ink-muted mb-7 max-w-md mx-auto leading-relaxed">
                  Create a free account to bookmark resources, write reviews, and receive personalised recommendations.
                </p>
                <div className="flex gap-3 justify-center">
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 16px 40px rgba(139,126,200,0.38)' }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary px-8 py-3 text-base"
                    >Start for Free</motion.button>
                  </Link>
                  <Link to="/login">
                    <motion.button whileHover={{ scale: 1.04 }} className="btn-secondary px-8 py-3 text-base">Sign In</motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        )}
      </div>

      <Footer />
    </PageTransition>
  )
}
