import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MagnifyingGlass } from '@phosphor-icons/react'
import { getAllWebsites } from '../api/api'
import WebsiteCard from '../components/WebsiteCard'
import { CATEGORIES } from '../constants/categories'
import { GridSkeleton } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'

const SORT_OPTIONS = [
  { value: 'popular', label: '🔥 Popular' },
  { value: 'rating',  label: '⭐ Rating'  },
  { value: 'az',      label: '🔤 A–Z'    },
]

export default function ExplorePage() {
  const [all,     setAll]     = useState([])
  const [shown,   setShown]   = useState([])
  const [loading, setLoading] = useState(true)
  const [cat,     setCat]     = useState('All')
  const [search,  setSearch]  = useState('')
  const [sort,    setSort]    = useState('popular')

  useEffect(() => {
    getAllWebsites()
      .then(r => { setAll(r.data); setShown(r.data) })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let res = [...all]
    if (cat !== 'All') res = res.filter(w => w.category === cat)
    if (search.trim()) {
      const q = search.toLowerCase()
      res = res.filter(w =>
        w.name?.toLowerCase().includes(q) ||
        w.description?.toLowerCase().includes(q) ||
        w.tags?.some(t => t.toLowerCase().includes(q))
      )
    }
    if (sort === 'popular') res.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0))
    else if (sort === 'rating') res.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))
    else if (sort === 'az') res.sort((a, b) => a.name?.localeCompare(b.name))
    setShown(res)
  }, [all, cat, search, sort])

  const activeMeta = CATEGORIES.find(c => c.name === cat)

  return (
    <PageTransition>

      {/* ── Header ── */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="blob blob-lavender w-96 h-96 -top-32 -left-32 opacity-25 pointer-events-none" />
        <div className="blob blob-peach w-72 h-72 top-0 right-0 opacity-15 pointer-events-none" style={{ animationDelay: '-5s' }} />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lavender-100 border border-lavender-200 text-lavender-700 text-sm font-semibold mb-5">
              🌐 All Websites
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-3">
              Explore the <span className="gradient-text">Collection</span>
            </h1>
            <p className="text-ink-muted text-lg">
              {all.length}+ handpicked websites — browse, filter, discover.
            </p>
          </motion.div>

          {/* Search + Sort */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-3 mt-8"
          >
            <div className="relative flex-1 max-w-sm">
              <MagnifyingGlass weight="bold" size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search websites, tools, tags…"
                className="input-pill pl-11 py-3 w-full"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {SORT_OPTIONS.map(opt => (
                <motion.button
                  key={opt.value}
                  onClick={() => setSort(opt.value)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all border"
                  style={sort === opt.value
                    ? { background: '#eeebfc', color: '#7261b0', borderColor: '#c4b8f0' }
                    : { background: 'white', color: '#6b7280', borderColor: '#e5e7eb' }
                  }
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category tabs (sticky) ── */}
      <div className="sticky top-16 z-30 bg-white/85 backdrop-blur-xl border-b border-ink-light/20 shadow-soft">
        <div className="section-container">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-none">
            {['All', ...CATEGORIES.map(c => c.name)].map((name) => {
              const meta = CATEGORIES.find(c => c.name === name)
              const active = cat === name
              return (
                <motion.button
                  key={name}
                  onClick={() => setCat(name)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all border"
                  style={active
                    ? { background: meta?.iconColor || '#8b7ec8', color: 'white', borderColor: 'transparent', boxShadow: `0 4px 16px ${meta?.iconColor || '#8b7ec8'}40` }
                    : { background: 'white', color: '#6b7280', borderColor: '#e5e7eb' }
                  }
                >
                  {name === 'All' ? '🌐 All' : name}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Category banner ── */}
      {cat !== 'All' && activeMeta && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-container mt-6"
        >
          <div
            className="rounded-2xl px-6 py-4 flex items-center gap-3 border"
            style={{ background: activeMeta.bg, borderColor: activeMeta.border }}
          >
            <activeMeta.icon weight="duotone" size={24} color={activeMeta.iconColor} />
            <div>
              <div className="font-bold text-sm" style={{ color: activeMeta.text }}>{activeMeta.name}</div>
              <div className="text-xs text-ink-faint">{activeMeta.tagline}</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Grid ── */}
      <div className="section-container py-10 pb-20">
        {loading ? (
          <GridSkeleton count={12} />
        ) : (
          <>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-ink-muted text-sm mb-6"
            >
              Showing <span className="font-semibold text-ink">{shown.length}</span> websites
              {cat !== 'All' && ` in ${cat}`}
              {search && ` matching "${search}"`}
            </motion.p>

            <AnimatePresence mode="popLayout">
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {shown.map((w, i) => (
                  <motion.div
                    key={w.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i < 12 ? i * 0.025 : 0 }}
                  >
                    <WebsiteCard website={w} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {shown.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <div className="text-6xl mb-5">🔍</div>
                <p className="text-ink text-lg font-medium mb-2">Nothing found</p>
                <p className="text-ink-muted text-sm">Try a different search term or category.</p>
              </motion.div>
            )}
          </>
        )}
      </div>

      <Footer />
    </PageTransition>
  )
}
