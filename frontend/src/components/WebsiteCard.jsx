import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookmarkSimple, ArrowSquareOut, Star, Eye } from '@phosphor-icons/react'
import { addBookmark, removeBookmarkByPair } from '../api/api'
import { useAuth } from '../context/AuthContext'
import { CATEGORIES } from '../constants/categories'
import toast from 'react-hot-toast'

/* ── Extract hostname ─────────────────────────────────────── */
function getDomain(url) {
  try { return new URL(url?.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '') }
  catch { return '' }
}

/* ── Logo with fallback ───────────────────────────────────── */
function SiteLogo({ url, name, meta }) {
  const domain = getDomain(url)
  const [failed, setFailed] = useState(!domain)

  if (failed || !domain) {
    return (
      <span className="text-3xl font-black leading-none" style={{ color: meta.iconColor }}>
        {name?.[0]?.toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
      alt={name}
      className="object-contain rounded-xl"
      style={{ width: 44, height: 44, padding: 2 }}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

/* ── Card ────────────────────────────────────────────────── */
export default function WebsiteCard({ website, initialBookmarked = false, onBookmarkChange, badge }) {
  const { user } = useAuth()
  const [bookmarked, setBookmarked] = useState(initialBookmarked)
  const [loading, setLoading] = useState(false)

  const meta = CATEGORIES.find(c => c.name === website.category) || CATEGORIES[0]

  async function handleBookmark(e) {
    e.preventDefault()
    e.stopPropagation()
    if (!user) { toast.error('Please sign in to bookmark'); return }
    setLoading(true)
    try {
      if (bookmarked) {
        await removeBookmarkByPair(user.id, website.id)
        setBookmarked(false)
        toast('Bookmark removed', { icon: '🗂️' })
      } else {
        await addBookmark({ userId: user.id, websiteId: website.id })
        setBookmarked(true)
        toast.success('Added to your library ✨')
      }
      onBookmarkChange?.()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white rounded-3xl overflow-hidden cursor-pointer group"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1.5px solid rgba(0,0,0,0.05)' }}
    >
      <Link to={`/website/${website.id}`} className="block">

        {/* ── Preview area ─────────────────────────────── */}
        <div
          className="relative h-44 flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(145deg, ${meta.iconBg} 0%, ${meta.iconColor}45 55%, ${meta.bg} 100%)`,
          }}
        >
          {/* Decorative blobs */}
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl opacity-55 pointer-events-none" style={{ background: meta.iconColor }} />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full blur-2xl opacity-20 pointer-events-none" style={{ background: meta.iconBg }} />

          {/* Dot texture */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />

          {/* Badge */}
          {badge && (
            <div className="absolute top-3 left-3 z-10">
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm"
                style={{ background: 'rgba(255,255,255,0.82)', color: meta.iconColor }}
              >
                {badge === 'Trending' ? '🔥 ' : badge === 'New' ? '✨ ' : ''}{badge}
              </motion.span>
            </div>
          )}

          {/* Centred logo */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex items-center justify-center rounded-2xl"
            style={{
              width: 80,
              height: 80,
              background: 'rgba(255,255,255,0.90)',
              backdropFilter: 'blur(12px)',
              boxShadow: `0 10px 36px ${meta.iconColor}35, 0 2px 10px rgba(0,0,0,0.08)`,
            }}
          >
            <SiteLogo url={website.url} name={website.name} meta={meta} />
          </motion.div>

          {/* Rating pill — bottom left */}
          {website.averageRating > 0 && (
            <div
              className="absolute bottom-3 left-3 z-10 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(6px)', color: '#a08930' }}
            >
              <Star weight="fill" size={11} color="#f9c540" />
              {website.averageRating.toFixed(1)}
            </div>
          )}

          {/* Bookmark — bottom right */}
          <motion.button
            whileHover={{ scale: 1.22 }}
            whileTap={{ scale: 0.82 }}
            onClick={handleBookmark}
            disabled={loading}
            className="absolute bottom-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all"
            style={bookmarked
              ? { background: meta.iconColor, color: 'white', boxShadow: `0 3px 12px ${meta.iconColor}55` }
              : { background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(6px)', color: meta.iconColor }
            }
          >
            <BookmarkSimple weight={bookmarked ? 'fill' : 'regular'} size={15} />
          </motion.button>
        </div>

        {/* ── Content ──────────────────────────────────── */}
        <div className="px-4 pt-3.5 pb-4">
          {/* Category chip */}
          <span
            className="inline-block text-xs px-2.5 py-0.5 rounded-full font-semibold mb-2"
            style={{ background: meta.bg, color: meta.text, border: `1px solid ${meta.border}` }}
          >
            {website.category}
          </span>

          <h3 className="font-bold text-sm leading-snug text-gray-800 truncate mb-1 group-hover:text-violet-600 transition-colors duration-200">
            {website.name}
          </h3>

          <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
            {website.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3.5">
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <Eye weight="duotone" size={13} color={meta.iconColor} />
              {website.viewCount || 0}
            </span>

            <motion.a
              href={website.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${meta.iconBg}cc, ${meta.bg})`,
                color: meta.iconColor,
                border: `1.5px solid ${meta.border}`,
                boxShadow: `0 2px 8px ${meta.iconColor}18`,
              }}
            >
              Visit <ArrowSquareOut weight="bold" size={11} />
            </motion.a>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
