import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowLeft, X } from 'lucide-react'
import { searchWebsites } from '../api/api'
import WebsiteCard from '../components/WebsiteCard'
import { GridSkeleton } from '../components/LoadingSkeleton'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const [results,  setResults]  = useState([])
  const [loading,  setLoading]  = useState(false)
  const [inputVal, setInputVal] = useState(query)
  const [focused,  setFocused]  = useState(false)

  useEffect(() => {
    setInputVal(query)
    if (!query) return
    setLoading(true)
    searchWebsites(query).then(r => setResults(r.data)).finally(() => setLoading(false))
  }, [query])

  function handleSearch(e) {
    e.preventDefault()
    if (inputVal.trim()) setSearchParams({ q: inputVal.trim() })
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-20 bg-paper">
        <div className="section-container pb-16">

          {/* Header area */}
          <div className="py-10" style={{ background: 'linear-gradient(180deg, #f8f6ff 0%, transparent 100%)' }}>
            <Link to="/" className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Library
            </Link>

            <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mb-6">
              <motion.div animate={{ scale: focused ? 1.01 : 1 }} className="relative flex-1">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focused ? 'text-lavender-500' : 'text-ink-faint'}`} />
                <input
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Search again…"
                  className="input-pill pl-11 py-3 text-sm"
                />
                {inputVal && (
                  <button type="button" onClick={() => setInputVal('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-muted transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
              <button type="submit" className="btn-primary px-6">Search</button>
            </form>

            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-2xl font-bold text-ink">
                {query
                  ? <>Results for <span className="gradient-text italic">"{query}"</span></>
                  : 'Search the Library'}
              </h1>
              {!loading && query && (
                <p className="text-ink-muted text-sm mt-1">{results.length} websites found</p>
              )}
            </motion.div>
          </div>

          {loading ? <GridSkeleton count={8} /> : results.length === 0 && query ? (
            <div className="bg-white rounded-3xl p-16 text-center shadow-soft border border-ink-light/20">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-ink text-lg font-medium mb-1">No results for "{query}"</p>
              <p className="text-ink-muted text-sm mb-6">Try a different keyword or browse categories</p>
              <Link to="/"><button className="btn-primary">Browse Library</button></Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.map((w, i) => (
                <motion.div key={w.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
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
