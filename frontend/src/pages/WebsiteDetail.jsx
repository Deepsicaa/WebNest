import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Tag } from 'lucide-react'
import { ArrowSquareOut, BookmarkSimple, Star, Eye, ChatCircle, PaperPlaneTilt } from '@phosphor-icons/react'
import { getWebsiteById, addBookmark, removeBookmarkByPair, checkBookmark, addReview, getReviewsByWebsite } from '../api/api'
import { useAuth } from '../context/AuthContext'
import StarRating from '../components/StarRating'
import { PageLoader } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import { CATEGORIES } from '../constants/categories'
import Footer from '../components/Footer'
import toast from 'react-hot-toast'

export default function WebsiteDetail() {
  const { id }   = useParams()
  const { user } = useAuth()

  const [website,    setWebsite]    = useState(null)
  const [reviews,    setReviews]    = useState([])
  const [bookmarked, setBookmarked] = useState(false)
  const [loading,    setLoading]    = useState(true)
  const [bmLoading,  setBmLoading]  = useState(false)
  const [rating,     setRating]     = useState(0)
  const [comment,    setComment]    = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    Promise.all([getWebsiteById(id), getReviewsByWebsite(id)])
      .then(([w, r]) => { setWebsite(w.data); setReviews(r.data) })
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!user || !website) return
    checkBookmark(user.id, id).then(r => setBookmarked(r.data.bookmarked)).catch(() => {})
  }, [user, id, website])

  async function handleBookmark() {
    if (!user) { toast.error('Please sign in first'); return }
    setBmLoading(true)
    try {
      if (bookmarked) {
        await removeBookmarkByPair(user.id, id)
        setBookmarked(false)
        setWebsite(w => ({ ...w, bookmarkCount: Math.max(0, w.bookmarkCount - 1) }))
        toast('Removed from library', { icon: '🗂️' })
      } else {
        await addBookmark({ userId: user.id, websiteId: id })
        setBookmarked(true)
        setWebsite(w => ({ ...w, bookmarkCount: w.bookmarkCount + 1 }))
        toast.success('Added to your library ✨')
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    } finally {
      setBmLoading(false)
    }
  }

  async function handleReview(e) {
    e.preventDefault()
    if (!user)        { toast.error('Sign in to leave a review'); return }
    if (rating === 0) { toast.error('Please choose a star rating'); return }
    setSubmitting(true)
    try {
      await addReview({ websiteId: id, rating, comment })
      const [w, r] = await Promise.all([getWebsiteById(id), getReviewsByWebsite(id)])
      setWebsite(w.data)
      setReviews(r.data)
      setRating(0)
      setComment('')
      toast.success('Review posted! 🌟')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoader />
  if (!website) return (
    <div className="min-h-screen flex items-center justify-center bg-paper">
      <div className="text-center">
        <p className="text-ink-muted text-xl mb-4">Website not found</p>
        <Link to="/"><button className="btn-primary">Go Home</button></Link>
      </div>
    </div>
  )

  const meta = CATEGORIES.find(c => c.name === website.category) || CATEGORIES[0]
  const Icon = meta.icon

  return (
    <PageTransition>
      <div className="min-h-screen pt-20" style={{ background: `linear-gradient(180deg, ${meta.bg} 0%, #faf9f6 200px)` }}>
        <div className="section-container pb-16 max-w-4xl">

          <Link to={`/category/${encodeURIComponent(website.category)}`}
            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink text-sm mb-7 mt-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> {website.category}
          </Link>

          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-card border border-ink-light/20 mb-8"
          >
            <div className="h-2" style={{ background: `linear-gradient(to right, ${meta.iconBg}, ${meta.border})` }} />

            <div className="p-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl font-black shadow-card"
                  style={{ background: meta.bg, border: `2px solid ${meta.border}`, color: meta.iconColor }}
                >
                  {website.name[0].toUpperCase()}
                </motion.div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h1 className="font-display text-3xl font-bold text-ink mb-2">{website.name}</h1>
                      <div className="flex items-center flex-wrap gap-2">
                        <span className="text-xs px-3 py-1 rounded-full font-semibold"
                          style={{ background: meta.bg, color: meta.text, border: `1px solid ${meta.border}` }}>
                          <Icon weight="fill" size={12} color="currentColor" style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />{website.category}
                        </span>
                        {website.averageRating > 0 && (
                          <div className="flex items-center gap-1.5">
                            <StarRating value={website.averageRating} readonly size="sm" />
                            <span className="text-ink-muted text-sm">
                              {website.averageRating.toFixed(1)} ({website.reviewCount} reviews)
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      <motion.button
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        onClick={handleBookmark}
                        disabled={bmLoading}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                          bookmarked
                            ? 'text-lavender-700 shadow-soft'
                            : 'bg-white text-ink-muted border border-ink-light/40 hover:border-lavender-300'
                        }`}
                        style={bookmarked ? { background: '#eeebfc', border: '1.5px solid #c4b8f0' } : {}}
                      >
                        <BookmarkSimple weight={bookmarked ? 'fill' : 'regular'} size={16} />
                        {bookmarked ? 'Saved' : 'Save'}
                      </motion.button>

                      <motion.a
                        href={website.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        className="btn-primary flex items-center gap-2"
                      >
                        Visit Site <ArrowSquareOut weight="bold" size={14} />
                      </motion.a>
                    </div>
                  </div>

                  <p className="text-ink-muted leading-relaxed mb-4">{website.description}</p>

                  {website.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-ink-faint mt-0.5" />
                      {website.tags.map(tag => (
                        <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-cream text-ink-muted border border-ink-light/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-7 pt-6 border-t border-ink-light/30">
                {[
                  { icon: <Eye weight="duotone" size={22} color={meta.iconColor} />,              label: 'Views',      value: website.viewCount || 0 },
                  { icon: <BookmarkSimple weight="duotone" size={22} color={meta.iconColor} />,  label: 'Saved',      value: website.bookmarkCount || 0 },
                  { icon: <Star weight="fill" size={22} color="#f9c540" />,                      label: 'Avg Rating', value: website.averageRating > 0 ? `${website.averageRating.toFixed(1)} / 5` : 'N/A' },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="text-center p-3 rounded-2xl" style={{ background: meta.bg }}>
                    <div className="flex justify-center mb-1">{icon}</div>
                    <div className="font-display text-xl font-bold text-ink">{value}</div>
                    <div className="text-ink-faint text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Reviews */}
          <div className={`grid gap-5 ${user ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {/* Write review */}
            {user && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-soft border border-ink-light/20"
              >
                <h3 className="font-display font-bold text-ink mb-4 flex items-center gap-2">
                  <ChatCircle weight="duotone" size={16} color={meta.iconColor} />
                  Write a Review
                </h3>
                <form onSubmit={handleReview} className="space-y-4">
                  <div>
                    <label className="text-ink-muted text-xs font-medium mb-2 block">Your Rating</label>
                    <StarRating value={rating} onChange={setRating} size="lg" />
                  </div>
                  <div>
                    <label className="text-ink-muted text-xs font-medium mb-2 block">Comment <span className="text-ink-faint">(optional)</span></label>
                    <textarea
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      placeholder="What did you think?"
                      rows={4}
                      className="input-field resize-none text-sm"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={submitting || rating === 0}
                    whileHover={{ scale: 1.02 }}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <PaperPlaneTilt weight="fill" size={14} />
                    {submitting ? 'Posting…' : 'Post Review'}
                  </motion.button>
                </form>
              </motion.div>
            )}

            {/* Reviews list */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className={`bg-white rounded-2xl p-6 shadow-soft border border-ink-light/20 ${user ? 'lg:col-span-2' : ''}`}
            >
              <h3 className="font-display font-bold text-ink mb-4 flex items-center gap-2">
                <Star weight="fill" size={16} color="#f9c540" />
                Community Reviews
                <span className="text-ink-faint font-sans font-normal text-sm">({reviews.length})</span>
              </h3>

              {reviews.length === 0 ? (
                <div className="text-center py-10">
                  <div className="text-3xl mb-2">📝</div>
                  <p className="text-ink-muted text-sm">No reviews yet. Be the first!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                  {reviews.map((rev, i) => (
                    <motion.div
                      key={rev.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="p-4 rounded-2xl border border-ink-light/30"
                      style={{ background: meta.bg }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: `linear-gradient(135deg, ${meta.iconColor}, #e8784e)` }}>
                            {rev.username?.[0]?.toUpperCase() || '?'}
                          </div>
                          <span className="text-ink font-medium text-sm">{rev.username}</span>
                        </div>
                        <StarRating value={rev.rating} readonly size="sm" />
                      </div>
                      {rev.comment && <p className="text-ink-muted text-sm leading-relaxed">{rev.comment}</p>}
                      <p className="text-ink-faint text-xs mt-2">
                        {new Date(rev.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  )
}
