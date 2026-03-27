import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react'
import WebNestLogo from '../components/WebNestLogo'
import { register } from '../api/api'
import { useAuth } from '../context/AuthContext'
import PageTransition from '../components/PageTransition'
import { CATEGORIES } from '../constants/categories'
import toast from 'react-hot-toast'

export default function Register() {
  const navigate = useNavigate()
  const { loginUser } = useAuth()
  const [step,    setStep]    = useState(1)
  const [form,    setForm]    = useState({ username: '', email: '', password: '', confirm: '' })
  const [prefs,   setPrefs]   = useState([])
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [errors,  setErrors]  = useState({})

  function validate() {
    const e = {}
    if (!form.username || form.username.length < 3) e.username = 'At least 3 characters'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.password || form.password.length < 6) e.password = 'At least 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return !Object.keys(e).length
  }

  async function handleSubmit() {
    setLoading(true)
    try {
      const res = await register({ username: form.username, email: form.email, password: form.password })
      loginUser(res.data.token, res.data.user)
      toast.success(`Your library is ready, ${res.data.user.username}! 📚`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <div
        className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #fff7f3 0%, #faf9f6 50%, #f8f6ff 100%)' }}
      >
        <div className="blob blob-peach w-80 h-80 top-0 -right-24 opacity-40" />
        <div className="blob blob-lavender w-64 h-64 bottom-0 -left-16 opacity-35" style={{ animationDelay: '-5s' }} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm relative z-10"
        >
          <div className="bg-white rounded-3xl p-8 shadow-card border border-ink-light/20">

            {/* Logo + title */}
            <div className="text-center mb-6">
              <Link to="/" className="inline-flex items-center gap-2 mb-4">
                <WebNestLogo size="md" />
                <span className="font-display font-bold text-xl">
                  <span className="text-ink">Web</span><span className="gradient-text">Nest</span>
                </span>
              </Link>
              <h1 className="font-display text-2xl font-bold text-ink">
                {step === 1 ? 'Create Your Library' : 'Your Interests'}
              </h1>
              <p className="text-ink-muted text-sm mt-1">
                {step === 1 ? 'Free forever. No card needed.' : 'Help us personalise your feed'}
              </p>
            </div>

            {/* Progress */}
            <div className="flex gap-2 mb-7">
              {[1, 2].map(s => (
                <div key={s} className={`flex-1 h-1 rounded-full transition-all duration-500 ${
                  s <= step
                    ? 'bg-gradient-to-r from-lavender-400 to-peach-400'
                    : 'bg-ink-light/40'
                }`} />
              ))}
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                {[
                  { key: 'username', label: 'Username', type: 'text', icon: User, placeholder: 'bookworm42' },
                  { key: 'email',    label: 'Email',    type: 'email', icon: Mail, placeholder: 'you@example.com' },
                ].map(({ key, label, type, icon: Icon, placeholder }) => (
                  <div key={key}>
                    <label className="block text-ink-muted text-xs font-medium mb-1.5">{label}</label>
                    <div className="relative">
                      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
                      <input
                        type={type}
                        value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className={`input-field pl-10 ${errors[key] ? 'border-rose-300' : ''}`}
                      />
                    </div>
                    {errors[key] && <p className="text-rose-500 text-xs mt-1">{errors[key]}</p>}
                  </div>
                ))}

                <div>
                  <label className="block text-ink-muted text-xs font-medium mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
                    <input
                      type={showPwd ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="Min 6 characters"
                      className={`input-field pl-10 pr-10 ${errors.password ? 'border-rose-300' : ''}`}
                    />
                    <button type="button" onClick={() => setShowPwd(!showPwd)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-muted">
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-rose-500 text-xs mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-ink-muted text-xs font-medium mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
                    <input
                      type="password"
                      value={form.confirm}
                      onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                      placeholder="Repeat password"
                      className={`input-field pl-10 ${errors.confirm ? 'border-rose-300' : ''}`}
                    />
                  </div>
                  {errors.confirm && <p className="text-rose-500 text-xs mt-1">{errors.confirm}</p>}
                </div>

                <motion.button
                  onClick={() => { if (validate()) setStep(2) }}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-3 mt-1"
                >
                  Continue →
                </motion.button>
              </motion.div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
                <p className="text-ink-faint text-xs">Select topics you love (optional)</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map(cat => {
                    const Icon = cat.icon
                    const sel  = prefs.includes(cat.name)
                    return (
                      <motion.button
                        key={cat.name}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPrefs(p => sel ? p.filter(c => c !== cat.name) : [...p, cat.name])}
                        className="flex items-center gap-2 p-2.5 rounded-xl text-left text-xs transition-all"
                        style={sel
                          ? { background: cat.bg, border: `1.5px solid ${cat.border}`, color: cat.text }
                          : { background: '#faf9f6', border: '1.5px solid #e8e2da', color: '#7a6e68' }
                        }
                      >
                        <Icon weight="duotone" size={14} color={sel ? cat.iconColor : '#b0a8a2'} />
                        <span className="truncate font-medium">{cat.name}</span>
                        {sel && <Check className="w-3 h-3 ml-auto flex-shrink-0" />}
                      </motion.button>
                    )
                  })}
                </div>

                <div className="flex gap-2 pt-2">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-2.5 text-sm">
                    ← Back
                  </button>
                  <motion.button
                    onClick={handleSubmit}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="btn-primary flex-1 py-2.5 text-sm disabled:opacity-60"
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mx-auto" />
                    ) : 'Create Account'}
                  </motion.button>
                </div>
              </motion.div>
            )}

            <div className="divider my-5" />
            <p className="text-center text-ink-muted text-sm">
              Already a member?{' '}
              <Link to="/login" className="text-lavender-600 hover:text-lavender-700 font-semibold transition-colors">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
