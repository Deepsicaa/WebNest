import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Plus, Trash2, X, AlertTriangle } from 'lucide-react'
import { GlobeHemisphereWest, Users, BookmarkSimple, MagnifyingGlass, Trash } from '@phosphor-icons/react'
import { getAdminStats, adminAddWebsite, adminDeleteWebsite, adminGetWebsites } from '../api/api'
import { useAuth } from '../context/AuthContext'
import { PageLoader } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import { CATEGORIES } from '../constants/categories'
import Footer from '../components/Footer'
import CountUp from '../components/CountUp'
import toast from 'react-hot-toast'

const INIT = { name: '', description: '', url: '', category: 'AI Tools', tags: '', imageUrl: '' }

export default function AdminPanel() {
  const { user, isAdmin, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [stats,    setStats]    = useState(null)
  const [websites, setWebsites] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form,     setForm]     = useState(INIT)
  const [saving,   setSaving]   = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [search,   setSearch]   = useState('')

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) { navigate('/'); toast.error('Admin access required') }
  }, [user, isAdmin, authLoading])

  useEffect(() => {
    if (!isAdmin) return
    setLoading(true)
    Promise.all([getAdminStats(), adminGetWebsites()])
      .then(([s, w]) => { setStats(s.data); setWebsites(w.data) })
      .finally(() => setLoading(false))
  }, [isAdmin])

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.name || !form.url || !form.description) { toast.error('Name, URL and description are required'); return }
    setSaving(true)
    try {
      await adminAddWebsite({
        ...form,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        url: form.url.startsWith('http') ? form.url : `https://${form.url}`,
      })
      toast.success('Website added to library ✨')
      setForm(INIT)
      setShowForm(false)
      const [s, w] = await Promise.all([getAdminStats(), adminGetWebsites()])
      setStats(s.data); setWebsites(w.data)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    try {
      await adminDeleteWebsite(id)
      setWebsites(ws => ws.filter(w => w.id !== id))
      setDeleteId(null)
      setStats(s => s ? { ...s, totalWebsites: s.totalWebsites - 1 } : s)
      toast('Website removed', { icon: '🗑️' })
    } catch {
      toast.error('Delete failed')
    }
  }

  if (authLoading || loading) return <PageLoader />

  const filtered = websites.filter(w =>
    w.name.toLowerCase().includes(search.toLowerCase()) ||
    w.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageTransition>
      <div className="min-h-screen pt-20 bg-paper">
        <div className="section-container pb-16">

          {/* Header */}
          <div className="flex items-center justify-between mt-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-soft"
                style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)' }}>
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-ink">Admin Panel</h1>
                <p className="text-ink-muted text-sm">Manage the library</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => setShowForm(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Website
            </motion.button>
          </div>

          {/* Stats */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Users,                 label: 'Total Users',     value: stats.totalUsers,     bg: '#f8f6ff', color: '#8b7ec8' },
                { icon: GlobeHemisphereWest,  label: 'Total Websites',  value: stats.totalWebsites,  bg: '#f0fdf8', color: '#24b08e' },
                { icon: BookmarkSimple,        label: 'Total Bookmarks', value: stats.totalBookmarks, bg: '#fff7f3', color: '#e8784e' },
              ].map(({ icon: Icon, label, value, bg, color }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-6 shadow-soft border border-ink-light/20 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                    <Icon weight="duotone" size={24} color={color} />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold text-ink">
                      <CountUp target={value} />
                    </div>
                    <div className="text-ink-muted text-sm">{label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Search + table */}
          <div className="bg-white rounded-2xl shadow-soft border border-ink-light/20 overflow-hidden">
            {/* Search bar */}
            <div className="p-4 border-b border-ink-light/30 flex items-center gap-3">
              <MagnifyingGlass weight="bold" size={15} className="text-ink-faint" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Filter by name or category…"
                className="flex-1 outline-none text-sm text-ink placeholder:text-ink-faint bg-transparent"
              />
              <span className="text-ink-faint text-xs">{filtered.length} items</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-light/30 bg-cream/50">
                    {['Website', 'Category', 'Views', 'Saves', 'Rating', ''].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-ink-faint font-medium text-xs uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-14 text-ink-muted">No websites found</td></tr>
                  ) : (
                    filtered.map((w, i) => {
                      const cat  = CATEGORIES.find(c => c.name === w.category)
                      return (
                        <motion.tr
                          key={w.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.015 }}
                          className="border-b border-ink-light/20 hover:bg-cream/50 transition-colors"
                        >
                          <td className="px-5 py-3">
                            <div className="font-medium text-ink text-sm">{w.name}</div>
                            <div className="text-ink-faint text-xs truncate max-w-[180px]">{w.url}</div>
                          </td>
                          <td className="px-5 py-3">
                            <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                              style={{ background: cat?.bg || '#faf9f6', color: cat?.text || '#7a6e68' }}>
                              {w.category}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-ink-muted text-sm">{w.viewCount || 0}</td>
                          <td className="px-5 py-3 text-ink-muted text-sm">{w.bookmarkCount || 0}</td>
                          <td className="px-5 py-3 text-amber-500 text-sm">
                            {w.averageRating > 0 ? `★ ${w.averageRating.toFixed(1)}` : '—'}
                          </td>
                          <td className="px-5 py-3">
                            <motion.button
                              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                              onClick={() => setDeleteId(w.id)}
                              className="p-1.5 rounded-lg text-rose-300 hover:text-rose-500 hover:bg-rose-50 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </td>
                        </motion.tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(45,41,38,0.35)', backdropFilter: 'blur(6px)' }}
            onClick={e => { if (e.target === e.currentTarget) setShowForm(false) }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-hover border border-ink-light/20 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-ink">Add New Website</h2>
                <button onClick={() => setShowForm(false)} className="btn-ghost p-2 rounded-xl">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                {[
                  { key: 'name',     label: 'Name',              placeholder: 'e.g. ChatGPT' },
                  { key: 'url',      label: 'URL',               placeholder: 'https://example.com' },
                  { key: 'imageUrl', label: 'Image URL (opt.)',  placeholder: 'https://…' },
                  { key: 'tags',     label: 'Tags (comma list)', placeholder: 'ai, chatbot, writing' },
                ].map(({ key, label, placeholder }) => (
                  <div key={key}>
                    <label className="block text-ink-muted text-xs font-medium mb-1.5">{label}</label>
                    <input
                      type="text"
                      value={form[key]}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      placeholder={placeholder}
                      className="input-field"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-ink-muted text-xs font-medium mb-1.5">Description</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    placeholder="Brief description…"
                    rows={3}
                    className="input-field resize-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-ink-muted text-xs font-medium mb-1.5">Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="input-field"
                  >
                    {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">Cancel</button>
                  <motion.button
                    type="submit" disabled={saving}
                    whileHover={{ scale: 1.02 }}
                    className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {saving
                      ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      : <><Plus className="w-4 h-4" /> Add Website</>
                    }
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(45,41,38,0.35)', backdropFilter: 'blur(6px)' }}
          >
            <motion.div
              initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
              className="bg-white rounded-3xl p-8 shadow-hover border border-rose-100 max-w-sm w-full text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-7 h-7 text-rose-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-ink mb-2">Remove Website?</h3>
              <p className="text-ink-muted text-sm mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1">Keep It</button>
                <button
                  onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-2.5 px-4 rounded-full bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 text-sm font-semibold transition-all"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </PageTransition>
  )
}
