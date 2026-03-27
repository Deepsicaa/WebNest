import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  motion, useInView, useScroll, useTransform,
  AnimatePresence, useMotionValue, useSpring,
} from 'framer-motion'
import { Star, ArrowRight, BookmarkSimple } from '@phosphor-icons/react'
import { CATEGORIES } from '../constants/categories'
import Footer from '../components/Footer'
import ParticleField from '../components/ParticleField'
import {
  AnimatedSection, StaggerGrid, StaggerItem,
  SplitHeading, AnimatedNumber,
} from '../components/AnimatedSection'

/* ── Aurora mesh (mouse-tracking) ───────────────────────── */
function AuroraMesh() {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 })
  const sy = useSpring(my, { stiffness: 40, damping: 20 })

  const bg = useTransform(
    [sx, sy],
    ([x, y]) =>
      `radial-gradient(ellipse 80% 70% at ${x * 100}% ${y * 100}%,
        rgba(196,184,240,0.55) 0%,
        rgba(252,213,190,0.35) 35%,
        rgba(196,220,252,0.25) 65%,
        transparent 100%)`
  )

  useEffect(() => {
    function onMove(e) {
      mx.set(e.clientX / window.innerWidth)
      my.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my])

  return (
    <motion.div
      style={{ background: bg }}
      className="absolute inset-0 pointer-events-none"
    />
  )
}

/* ── Floating mock card data ───────────────────────────── */
const MOCK_CARDS = [
  { name: 'Figma',    category: 'Design Tools',    desc: 'Collaborative interface design.', url: 'figma.com',   color: '#a930d0', bg: '#fdf5ff' },
  { name: 'GitHub',   category: 'Developer Tools',  desc: 'Where the world builds software.', url: 'github.com', color: '#4a4a6a', bg: '#f5f5f8' },
  { name: 'ChatGPT',  category: 'AI Tools',         desc: 'AI assistant for anything.',       url: 'openai.com', color: '#5c4d96', bg: '#f8f6ff' },
  { name: 'Notion',   category: 'Productivity',     desc: 'All-in-one workspace.',            url: 'notion.so',  color: '#189175', bg: '#f0fdf8' },
  { name: 'Duolingo', category: 'Study',            desc: 'Learn a language for free.',       url: 'duolingo.com', color: '#2968d4', bg: '#f0f5ff' },
]

const FEATURES = [
  { icon: '🧠', title: 'AI Recommendations', desc: 'Personalised picks based on what you bookmark and browse.', from: '#f8f6ff', to: '#f0ebff', border: '#ddd7f8' },
  { icon: '🔖', title: 'Smart Bookmarks',    desc: 'Save favourites to your personal library, organised by category.', from: '#fff5f0', to: '#fff0eb', border: '#fcd5be' },
  { icon: '📂', title: '10 Categories',      desc: 'AI tools to entertainment — every type of resource covered.', from: '#f0f5ff', to: '#ebf0ff', border: '#c0d8fc' },
  { icon: '⭐', title: 'Reviews & Ratings',  desc: 'Community-powered ratings to surface the very best picks.', from: '#fffbf0', to: '#fff8e8', border: '#fde9a8' },
]

const STEPS = [
  { num: 1, icon: '🔍', title: 'Browse & Discover', desc: 'Explore 110+ curated websites across 10 categories. Find exactly what you need.' },
  { num: 2, icon: '🔖', title: 'Save & Organise',   desc: 'Bookmark your favourites to build a personal library you can return to anytime.' },
  { num: 3, icon: '✨', title: 'Get AI Picks',       desc: 'Our AI surfaces personalised recommendations based on your taste and interests.' },
]

const TESTIMONIALS = [
  { name: 'Sarah K.', role: 'UX Designer',  text: 'WebNest is where I find every design tool I need. The AI picks are scarily accurate.', emoji: '👩‍🎨', rating: 5 },
  { name: 'Alex M.',  role: 'Developer',    text: "I've bookmarked 40+ dev tools here. The categorisation is perfect.", emoji: '👨‍💻', rating: 5 },
  { name: 'Priya S.', role: 'Student',      text: 'The study resources section changed how I learn. Nothing spammy, all curated.', emoji: '👩‍🎓', rating: 5 },
]

/* ── Floating mock card ───────────────────────────────── */
function FloatingCard({ card, style, delay }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className="absolute hidden lg:block"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-52 bg-white/90 backdrop-blur-md rounded-2xl p-3.5 border border-white"
        style={{ boxShadow: `0 24px 60px -10px ${card.color}28, 0 4px 16px rgba(0,0,0,0.06)` }}
      >
        <div className="flex items-center gap-2.5 mb-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
            style={{ background: card.bg }}
          >
            {!imgFailed ? (
              <img
                src={`https://www.google.com/s2/favicons?domain=${card.url}&sz=64`}
                alt={card.name}
                className="w-5 h-5 object-contain"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className="text-sm font-black" style={{ color: card.color }}>{card.name[0]}</span>
            )}
          </div>
          <div className="min-w-0">
            <div className="font-bold text-xs text-gray-800 truncate">{card.name}</div>
            <div className="text-xs text-gray-400">{card.category}</div>
          </div>
          <BookmarkSimple weight="fill" size={14} className="ml-auto flex-shrink-0" style={{ color: card.color }} />
        </div>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-2">{card.desc}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} weight="fill" size={9} color={i < 4 ? '#f9c540' : '#e5e7eb'} />
            ))}
          </div>
          <span className="text-xs font-semibold" style={{ color: card.color }}>Visit →</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Animated cycling words ─────────────────────────── */
const WORDS = ['Discover', 'Explore', 'Bookmark', 'Collect', 'Curate']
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
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        exit={{ y: -36, opacity: 0, filter: 'blur(6px)' }}
        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block gradient-text"
      >
        {WORDS[i]}
      </motion.span>
    </AnimatePresence>
  )
}

export default function LandingPage() {
  const heroRef  = useRef(null)
  const { scrollY } = useScroll()

  /* Parallax layers */
  const blobY1   = useTransform(scrollY, [0, 600], [0, -80])
  const blobY2   = useTransform(scrollY, [0, 600], [0, -50])
  const heroContentY = useTransform(scrollY, [0, 500], [0, 60])

  return (
    <div className="overflow-hidden">

      {/* ══════════════════════════ HERO ══════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

        {/* Base gradient */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #f0ebff 0%, #fff5f0 40%, #f0f8ff 70%, #f0fff8 100%)' }} />

        {/* Mouse-tracking aurora */}
        <AuroraMesh />

        {/* Parallax blobs */}
        <motion.div style={{ y: blobY1 }} className="absolute inset-0 pointer-events-none">
          <div className="blob blob-lavender w-[560px] h-[560px] -top-40 -left-40 opacity-60" />
          <div className="blob blob-sage     w-[300px] h-[300px] top-1/2 left-1/3 opacity-25" style={{ animationDelay: '-12s' }} />
        </motion.div>
        <motion.div style={{ y: blobY2 }} className="absolute inset-0 pointer-events-none">
          <div className="blob blob-peach    w-[420px] h-[420px] -bottom-24 -right-24 opacity-50" style={{ animationDelay: '-6s' }} />
          <div className="blob blob-sky      w-[240px] h-[240px] top-1/4 right-1/4 opacity-25" style={{ animationDelay: '-4s' }} />
        </motion.div>

        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'radial-gradient(#9b8ec4 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Canvas particles */}
        <ParticleField count={35} opacity={0.7} />

        {/* Floating mock cards */}
        <FloatingCard card={MOCK_CARDS[0]} style={{ left: '4%',  top: '22%' }}    delay={0.9}  />
        <FloatingCard card={MOCK_CARDS[1]} style={{ left: '3%',  bottom: '16%' }} delay={1.1} />
        <FloatingCard card={MOCK_CARDS[2]} style={{ right: '4%', top: '20%' }}    delay={1.0}  />
        <FloatingCard card={MOCK_CARDS[3]} style={{ right: '3%', bottom: '18%' }} delay={1.2} />

        {/* ── Content ── */}
        <motion.div style={{ y: heroContentY }} className="relative z-10 text-center px-4 max-w-3xl mx-auto">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-semibold bg-white/80 backdrop-blur-sm border border-lavender-200 text-lavender-700 shadow-soft"
          >
            <motion.span animate={{ rotate: [0, 20, -10, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 1 }} className="text-base">✨</motion.span>
            Your smart digital reading nook
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-ink mb-6 leading-[1.1]"
          >
            <CyclingWord />
            <br />
            <span style={{ fontStyle: 'italic' }}>the web's finest</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-ink-muted text-lg sm:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
          >
            110+ handpicked websites across 10 categories — bookmark favourites, get AI recommendations, and build your personal web library.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
          >
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(139,126,200,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary px-10 py-4 text-base font-bold rounded-2xl w-full sm:w-auto"
              >
                Start for Free →
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary px-10 py-4 text-base rounded-2xl w-full sm:w-auto"
              >
                Sign In
              </motion.button>
            </Link>
          </motion.div>

          {/* Micro-stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-8 text-sm text-ink-muted"
          >
            {[['110+', 'Websites'], ['10', 'Categories'], ['AI', 'Powered'], ['Free', 'Forever']].map(([n, l]) => (
              <div key={l} className="flex items-center gap-1.5">
                <span className="font-bold text-ink">{n}</span>
                <span>{l}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-35"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-lavender-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-lavender-400" />
        </motion.div>
      </section>

      {/* ══════════════════════ STATS BAR ════════════════════════ */}
      <section className="py-16">
        <div className="section-container">
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {[
              { value: '110+', label: 'Curated Sites', icon: '🌐' },
              { value: '10',   label: 'Categories',    icon: '📂' },
              { value: 'AI',   label: 'Personalised',  icon: '🧠' },
              { value: '100%', label: 'Free to Use',   icon: '💜' },
            ].map(({ value, label, icon }) => (
              <StaggerItem key={label}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}
                  className="bg-white rounded-2xl p-6 text-center border border-ink-light/20 shadow-soft transition-all duration-300"
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="font-display text-3xl font-bold gradient-text mb-1">
                    <AnimatedNumber value={value} />
                  </div>
                  <div className="text-ink-muted text-sm">{label}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ══════════════════════ FEATURES ═════════════════════════ */}
      <section className="py-20 relative">
        <div className="blob blob-lavender w-80 h-80 -top-20 -right-20 opacity-25 pointer-events-none" />
        <div className="section-container relative z-10">
          <AnimatedSection className="text-center mb-14">
            <SplitHeading
              text="Everything you need to explore the web better"
              className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3"
            />
            <p className="text-ink-muted max-w-md mx-auto mt-3">Built for curious minds who want the best, not the rest.</p>
          </AnimatedSection>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map(({ icon, title, desc, from, to, border }, i) => (
              <StaggerItem key={title}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: '0 24px 48px rgba(0,0,0,0.09)' }}
                  className="rounded-3xl p-7 border cursor-default transition-all duration-300 h-full"
                  style={{ background: `linear-gradient(135deg, ${from}, ${to})`, borderColor: border }}
                >
                  <motion.div
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
                    className="text-4xl mb-5"
                  >
                    {icon}
                  </motion.div>
                  <h3 className="font-bold text-ink mb-2 text-base">{title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS ════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="blob blob-peach w-72 h-72 -bottom-20 -left-20 opacity-30 pointer-events-none" style={{ animationDelay: '-8s' }} />
        <div className="section-container relative z-10">
          <AnimatedSection className="text-center mb-14">
            <SplitHeading
              text="Up and running in 3 steps"
              className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3"
            />
            <p className="text-ink-muted mt-3">No complexity. Just discovery.</p>
          </AnimatedSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(33%-2rem)] right-[calc(33%-2rem)] h-px"
              style={{ background: 'linear-gradient(to right, #ddd7f8, #fcd5be, #ddd7f8)' }} />

            {STEPS.map(({ num, icon, title, desc }) => (
              <StaggerItem key={num}>
                <div className="text-center relative">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [-3, 3, 0] }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5 text-3xl shadow-soft bg-white border border-ink-light/20 relative z-10"
                  >
                    {icon}
                    <span
                      className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)' }}
                    >
                      {num}
                    </span>
                  </motion.div>
                  <h3 className="font-bold text-ink mb-2">{title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed max-w-xs mx-auto">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ═══════════════════ CATEGORY PILLS ══════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, transparent, rgba(240,235,255,0.4), transparent)' }}>
        <div className="section-container">
          <AnimatedSection className="text-center mb-10">
            <SplitHeading
              text="10 categories, endless discovery"
              className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3"
            />
            <p className="text-ink-muted mt-3">From AI tools to entertainment — every corner of the web, curated.</p>
          </AnimatedSection>

          <StaggerGrid className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map(({ name, icon: Icon, iconColor, bg, border, text }) => (
              <StaggerItem key={name}>
                <motion.div whileHover={{ scale: 1.08, y: -4 }}>
                  <Link to="/register">
                    <div
                      className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border font-semibold text-sm cursor-pointer transition-all"
                      style={{ background: bg, borderColor: border, color: text }}
                    >
                      <Icon weight="duotone" size={16} color={iconColor} />
                      {name}
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ════════════════════════ */}
      <section className="py-20">
        <div className="section-container">
          <AnimatedSection className="text-center mb-12">
            <SplitHeading
              text="Loved by curious minds"
              className="font-display text-3xl font-bold text-ink mb-3"
            />
            <p className="text-ink-muted mt-3">Join readers who've made WebNest their digital home.</p>
          </AnimatedSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map(({ name, role, text, emoji, rating }) => (
              <StaggerItem key={name}>
                <motion.div
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.07)' }}
                  className="bg-white rounded-3xl p-7 border border-ink-light/20 shadow-soft transition-all duration-300 h-full"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rating }).map((_, j) => (
                      <Star key={j} weight="fill" size={14} color="#f9c540" />
                    ))}
                  </div>
                  <p className="text-ink-muted text-sm leading-relaxed mb-6">"{text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{emoji}</div>
                    <div>
                      <div className="font-bold text-sm text-ink">{name}</div>
                      <div className="text-xs text-ink-faint">{role}</div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ════════════════════════ */}
      <section className="py-20">
        <div className="section-container">
          <AnimatedSection>
            <motion.div
              whileInView={{ scale: [0.97, 1] }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden text-center p-16 md:p-24"
              style={{ background: 'linear-gradient(135deg, #f0ebff 0%, #fff5f0 50%, #f0f8ff 100%)', border: '1.5px solid #ddd7f8' }}
            >
              <div className="blob blob-lavender w-72 h-72 -top-24 -left-24 opacity-60" />
              <div className="blob blob-peach w-56 h-56 -bottom-20 -right-12 opacity-50" style={{ animationDelay: '-5s' }} />
              <ParticleField count={18} opacity={0.35} />

              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                  className="text-6xl mb-6"
                >
                  🏛️
                </motion.div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-ink mb-4">
                  Your personal web library<br />
                  <span className="gradient-text">starts here</span>
                </h2>
                <p className="text-ink-muted text-lg mb-10 max-w-md mx-auto">
                  Free forever. No credit card needed. Just the web's best, organised for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 24px 50px rgba(139,126,200,0.38)' }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary px-12 py-4 text-base font-bold rounded-2xl"
                    >
                      Create Free Account →
                    </motion.button>
                  </Link>
                  <Link to="/explore">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      className="btn-secondary px-12 py-4 text-base rounded-2xl"
                    >
                      Browse First
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
