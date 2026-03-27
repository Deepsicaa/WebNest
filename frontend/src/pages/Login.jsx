import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import WebNestLogo from '../components/WebNestLogo'
import { login } from '../api/api'
import { useAuth } from '../context/AuthContext'
import PageTransition from '../components/PageTransition'
import toast from 'react-hot-toast'

export default function Login() {
  const navigate  = useNavigate()
  const { loginUser } = useAuth()
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [errors,  setErrors]  = useState({})

  function validate() {
    const e = {}
    if (!form.email)    e.email    = 'Email is required'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return !Object.keys(e).length
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const res = await login(form)
      loginUser(res.data.token, res.data.user)
      toast.success(`Welcome back, ${res.data.user.username}! 📖`)
      navigate(res.data.user.role === 'ADMIN' ? '/admin' : '/dashboard')
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed'
      toast.error(msg)
      setErrors({ general: 'Invalid email or password' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <div
        className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #f8f6ff 0%, #faf9f6 50%, #fff7f3 100%)' }}
      >
        {/* Blobs */}
        <div className="blob blob-lavender w-80 h-80 top-0 -left-24 opacity-40" />
        <div className="blob blob-peach w-64 h-64 bottom-0 -right-16 opacity-35" style={{ animationDelay: '-5s' }} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm relative z-10"
        >
          {/* Card */}
          <div className="bg-white rounded-3xl p-8 shadow-card border border-ink-light/20">

            {/* Logo */}
            <div className="text-center mb-7">
              <Link to="/" className="inline-flex items-center gap-2 mb-5">
                <WebNestLogo size="md" />
                <span className="font-display font-bold text-xl">
                  <span className="text-ink">Web</span>
                  <span className="gradient-text">Nest</span>
                </span>
              </Link>
              <h1 className="font-display text-2xl font-bold text-ink">Welcome back</h1>
              <p className="text-ink-muted text-sm mt-1">Sign in to your library</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm text-center"
                >
                  {errors.general}
                </motion.div>
              )}

              <div>
                <label className="block text-ink-muted text-xs font-medium mb-1.5">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={`input-field pl-10 ${errors.email ? 'border-rose-300 focus:border-rose-400' : ''}`}
                  />
                </div>
                {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-ink-muted text-xs font-medium mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    placeholder="••••••••"
                    className={`input-field pl-10 pr-10 ${errors.password ? 'border-rose-300' : ''}`}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-muted transition-colors">
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full py-3 mt-1 disabled:opacity-60"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : 'Sign In'}
              </motion.button>
            </form>

            <div className="divider my-6" />

            <p className="text-center text-ink-muted text-sm">
              New to WebNest?{' '}
              <Link to="/register" className="text-lavender-600 hover:text-lavender-700 font-semibold transition-colors">
                Create an account
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
