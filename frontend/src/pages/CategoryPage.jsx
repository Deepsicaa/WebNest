import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, SlidersHorizontal } from 'lucide-react'
import { getWebsitesByCategory } from '../api/api'
import WebsiteCard from '../components/WebsiteCard'
import { GridSkeleton } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import { CATEGORIES } from '../constants/categories'
import Footer from '../components/Footer'

const SORT_OPTIONS = [
  { label: '⭐ Top Rated',       value: 'rating' },
  { label: '🔖 Most Saved',      value: 'bookmarks' },
  { label: '👁 Most Viewed',     value: 'views' },
  { label: '🆕 Newest',          value: 'newest' },
]

export default function CategoryPage() {
  const { category } = useParams()
  const cat = decodeURIComponent(category)

  const [websites, setWebsites] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [sortBy,   setSortBy]   = useState('rating')

  const meta = CATEGORIES.find(c => c.name === cat) || CATEGORIES[0]
  const Icon = meta.icon

  useEffect(() => {
    setLoading(true)
    getWebsitesByCategory(cat).then(r => setWebsites(r.data)).finally(() => setLoading(false))
  }, [cat])

  const sorted = [...websites].sort((a, b) => {
    if (sortBy === 'rating')    return b.averageRating  - a.averageRating
    if (sortBy === 'bookmarks') return b.bookmarkCount  - a.bookmarkCount
    if (sortBy === 'views')     return b.viewCount      - a.viewCount
    if (sortBy === 'newest')    return new Date(b.createdAt) - new Date(a.createdAt)
    return 0
  })

  return (
    <PageTransition>
      <div className="min-h-screen pt-20" style={{ background: `linear-gradient(180deg, ${meta.bg} 0%, #faf9f6 200px)` }}>

        {/* Hero banner */}
        <div className="relative overflow-hidden py-14" style={{ background: meta.bg }}>
          <div
            className="absolute inset-0 opacity-30"
            style={{ backgroundImage: `radial-gradient(circle at 80% 50%, ${meta.iconBg} 0%, transparent 60%)` }}
          />
          <div className="section-container relative z-10">
            <Link to="/" className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Library
            </Link>

            <div className="flex items-center gap-5">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 180 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-card"
                style={{ background: meta.iconBg }}
              >
                <Icon weight="duotone" size={36} color={meta.iconColor} />
              </motion.div>

              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-display text-3xl sm:text-4xl font-bold text-ink"
                >
                  {cat}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-ink-muted text-sm mt-1"
                >
                  {meta.tagline} · {loading ? '…' : websites.length} resources
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="section-container pb-16">
          {/* Sort bar */}
          <div className="flex items-center gap-3 py-5 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-ink-faint" />
            <span className="text-ink-muted text-sm">Sort by</span>
            <div className="flex gap-2 flex-wrap">
              {SORT_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    sortBy === opt.value
                      ? 'text-white shadow-soft'
                      : 'bg-white text-ink-muted border border-ink-light/40 hover:border-lavender-300'
                  }`}
                  style={sortBy === opt.value ? { background: meta.iconColor } : {}}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? <GridSkeleton count={8} /> : sorted.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center shadow-soft border border-ink-light/20">
              <Icon weight="duotone" size={56} color={meta.iconColor + '60'} className="mx-auto mb-4 block" />
              <p className="text-ink-muted">No websites in this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sorted.map((w, i) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <WebsiteCard website={w} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </PageTransition>
  )
}
