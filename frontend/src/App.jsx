import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from './context/AuthContext'
import Navbar      from './components/Navbar'
import AIChatbot   from './components/AIChatbot'
import WebNestLogo from './components/WebNestLogo'
import { PageLoader } from './components/LoadingSkeleton'

/* ── Lazy-loaded pages (code-split per route) ─────────────── */
const Home          = lazy(() => import('./pages/Home'))
const LandingPage   = lazy(() => import('./pages/LandingPage'))
const ExplorePage   = lazy(() => import('./pages/ExplorePage'))
const CategoryPage  = lazy(() => import('./pages/CategoryPage'))
const WebsiteDetail = lazy(() => import('./pages/WebsiteDetail'))
const Login         = lazy(() => import('./pages/Login'))
const Register      = lazy(() => import('./pages/Register'))
const Dashboard     = lazy(() => import('./pages/Dashboard'))
const AdminPanel    = lazy(() => import('./pages/AdminPanel'))
const SearchResults = lazy(() => import('./pages/SearchResults'))

/* Show Home for logged-in users, LandingPage for guests */
function HomeOrLanding() {
  const { user } = useAuth()
  return user ? <Home /> : <LandingPage />
}

export default function App() {
  const location = useLocation()
  const { user } = useAuth()

  const isLanding   = location.pathname === '/' && !user
  const isDashboard = location.pathname === '/dashboard'

  return (
    <div className="min-h-screen bg-paper">
      {isLanding ? <LandingNavbar /> : isDashboard ? null : <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"                   element={<HomeOrLanding />} />
            <Route path="/explore"            element={<ExplorePage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/website/:id"        element={<WebsiteDetail />} />
            <Route path="/search"             element={<SearchResults />} />
            <Route path="/login"              element={<Login />} />
            <Route path="/register"           element={<Register />} />
            <Route path="/dashboard"          element={<Dashboard />} />
            <Route path="/admin"              element={<AdminPanel />} />
            <Route path="*"                   element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <AIChatbot />
    </div>
  )
}

/* ── Minimal transparent navbar for the landing page ───────── */
function LandingNavbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.div whileHover={{ rotate: -8, scale: 1.1 }} transition={{ type: 'spring', stiffness: 300 }}>
              <WebNestLogo size="sm" />
            </motion.div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-lg text-ink">Web</span>
              <span className="font-display font-bold text-lg gradient-text">Nest</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link to="/explore">
              <motion.button whileHover={{ scale: 1.04 }} className="btn-ghost text-sm">
                Explore
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button whileHover={{ scale: 1.04 }} className="btn-ghost text-sm">
                Sign In
              </motion.button>
            </Link>
            <Link to="/register">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="btn-primary text-sm">
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

/* ── 404 ─────────────────────────────────────────────────── */
function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper">
      <div className="text-center">
        <div className="text-8xl font-black gradient-text mb-4">404</div>
        <p className="text-ink-muted text-xl mb-6">Page not found</p>
        <Link to="/">
          <button className="btn-primary">Go Home</button>
        </Link>
      </div>
    </div>
  )
}
