import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, PaperPlaneTilt } from '@phosphor-icons/react'
import { searchWebsites, getAllWebsites } from '../api/api'
import { useAuth } from '../context/AuthContext'

/* ── Intent detection ──────────────────────────────────────── */
const GREETINGS = ['hi', 'hello', 'hey', 'hii', 'sup', 'yo', 'hola', 'good morning', 'good evening']

const CATEGORY_KEYWORDS = {
  'AI Tools':           ['ai', 'artificial intelligence', 'chatgpt', 'gpt', 'llm', 'openai', 'automation', 'robot', 'machine learning', 'midjourney', 'copilot'],
  'Study':              ['study', 'learn', 'learning', 'education', 'course', 'tutorial', 'lecture', 'academic', 'university', 'class'],
  'Developer Tools':    ['developer', 'dev', 'code', 'coding', 'programming', 'github', 'git', 'software', 'api', 'terminal', 'ide'],
  'Design Tools':       ['design', 'figma', 'ui', 'ux', 'graphic', 'creative', 'adobe', 'sketch', 'visual', 'color', 'typography'],
  'Entertainment':      ['entertainment', 'fun', 'video', 'music', 'streaming', 'netflix', 'youtube', 'media', 'watch', 'listen'],
  'Games':              ['game', 'games', 'gaming', 'play', 'steam', 'esports', 'chess', 'puzzle'],
  'Movies':             ['movie', 'films', 'cinema', 'series', 'tv', 'show', 'imdb'],
  'Exams':              ['exam', 'test', 'quiz', 'mock', 'practice', 'gre', 'sat', 'competitive', 'aptitude'],
  'Productivity':       ['productivity', 'focus', 'todo', 'task', 'organize', 'notion', 'work', 'manage', 'calendar', 'pomodoro'],
  'Knowledge & Social': ['news', 'wiki', 'wikipedia', 'knowledge', 'read', 'articles', 'blog', 'social', 'community', 'forum'],
}

const BOT_FOUND_REPLIES = [
  (cat) => `Here are my top picks for **${cat}** ✨`,
  (cat) => `Found some great **${cat}** sites for you 🎯`,
  (cat) => `Curated just for you — the best in **${cat}** 🚀`,
]

const QUICK_CHIPS = [
  { label: '🤖 AI Tools',     query: 'AI tools' },
  { label: '💻 Coding sites', query: 'coding' },
  { label: '📚 Study',        query: 'study' },
  { label: '🎨 Design',       query: 'design' },
  { label: '⚡ Productivity', query: 'productivity' },
]

function parseIntent(msg) {
  const lower = msg.toLowerCase().trim()
  if (GREETINGS.some(g => lower === g || lower.startsWith(g + ' '))) return { type: 'greeting' }
  if (['help', 'what can you do', 'how does this work', 'commands'].some(w => lower.includes(w))) return { type: 'help' }
  for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
    if (kws.some(kw => lower.includes(kw))) return { type: 'category', category: cat }
  }
  return { type: 'search', query: msg }
}

/* ── Mini website card inside chat ─────────────────────────── */
function MiniCard({ w }) {
  const [imgFailed, setImgFailed] = useState(false)
  let domain = ''
  try { domain = new URL(w.url?.startsWith('http') ? w.url : `https://${w.url}`).hostname.replace('www.', '') } catch {}

  return (
    <a
      href={w.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white border border-gray-100 hover:border-lavender-300 hover:shadow-sm transition-all group"
    >
      <div className="w-8 h-8 rounded-lg bg-lavender-50 flex items-center justify-center flex-shrink-0 overflow-hidden border border-lavender-100">
        {!imgFailed && domain ? (
          <img
            src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
            alt=""
            className="w-5 h-5 object-contain"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="text-xs font-black text-lavender-500">{w.name?.[0]}</span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-gray-800 truncate group-hover:text-lavender-700 transition-colors">{w.name}</div>
        <div className="text-xs text-gray-400 truncate">{w.description?.slice(0, 45)}{w.description?.length > 45 ? '…' : ''}</div>
      </div>
      <span className="text-xs text-lavender-400 flex-shrink-0">→</span>
    </a>
  )
}

/* ── Text renderer (basic markdown) ────────────────────────── */
function BotText({ text }) {
  const html = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    .replace(/•/g, '&bull;')
    .split('\n').join('<br/>')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/* ── Main component ─────────────────────────────────────────── */
export default function AIChatbot() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [allSites, setAllSites] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Hey${user ? ' ' + user.username : ''}! 👋 I'm **WebNest AI**. Ask me to find websites — try _"show me AI tools"_ or _"best study sites"_.`,
      sites: [],
    },
  ])
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    getAllWebsites().then(r => setAllSites(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300)
  }, [open])

  async function send(override) {
    const text = (override ?? input).trim()
    if (!text) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text, sites: [] }])
    setLoading(true)

    try {
      const intent = parseIntent(text)

      if (intent.type === 'greeting') {
        setMessages(prev => [...prev, {
          role: 'bot',
          text: `Hey there${user ? ', **' + user.username + '**' : ''}! 😊 What kind of websites are you looking for today?`,
          sites: [],
        }])
      } else if (intent.type === 'help') {
        setMessages(prev => [...prev, {
          role: 'bot',
          text: "I can help you find websites! Try asking:\n• _Show me AI tools_\n• _Best sites for coding_\n• _Study resources_\n• _Design tools_\n• _Productivity apps_",
          sites: [],
        }])
      } else if (intent.type === 'category') {
        const sites = allSites.filter(w => w.category === intent.category).slice(0, 5)
        const replyFn = BOT_FOUND_REPLIES[Math.floor(Math.random() * BOT_FOUND_REPLIES.length)]
        setMessages(prev => [...prev, { role: 'bot', text: replyFn(intent.category), sites }])
      } else {
        const r = await searchWebsites(text)
        const sites = (r.data || []).slice(0, 5)
        if (sites.length > 0) {
          setMessages(prev => [...prev, { role: 'bot', text: `Found these for **"${text}"** ✨`, sites }])
        } else {
          setMessages(prev => [...prev, {
            role: 'bot',
            text: `Hmm, nothing specific for that. Try _"AI tools"_, _"design sites"_, or _"study resources"_ 🔍`,
            sites: [],
          }])
        }
      }
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Oops, something went wrong. Try again! 🙈', sites: [] }])
    } finally {
      setLoading(false)
    }
  }

  const showChips = messages.length <= 2

  return (
    <>
      {/* ── Floating button ── */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center text-white"
        style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)', boxShadow: '0 8px 32px rgba(139,126,200,0.5)' }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X weight="bold" size={22} />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-2xl">🤖</motion.span>
          )}
        </AnimatePresence>
        {!open && <span className="absolute inset-0 rounded-2xl animate-ping opacity-25" style={{ background: 'linear-gradient(135deg, #8b7ec8, #e8784e)' }} />}
      </motion.button>

      {/* ── Chat panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed bottom-24 right-6 z-50 flex flex-col rounded-3xl overflow-hidden border border-white/60"
            style={{ width: 360, maxHeight: '72vh', background: '#f7f7fb', boxShadow: '0 32px 80px rgba(0,0,0,0.18)' }}
          >
            {/* Header */}
            <div
              className="px-5 py-4 flex items-center gap-3 flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #8b7ec8 0%, #b07cc8 100%)' }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-xl"
              >
                🤖
              </motion.div>
              <div>
                <div className="font-bold text-white text-sm">WebNest AI</div>
                <div className="text-xs text-white/65">Web discovery assistant</div>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-green-400"
                />
                <span className="text-xs text-white/65">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'bot' ? (
                    <div className="flex items-start gap-2 max-w-[90%]">
                      <div className="w-7 h-7 rounded-lg bg-lavender-100 border border-lavender-200 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">🤖</div>
                      <div className="space-y-1.5">
                        <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white border border-gray-100 text-sm text-gray-700 leading-relaxed shadow-sm">
                          <BotText text={msg.text} />
                        </div>
                        {msg.sites?.length > 0 && (
                          <div className="space-y-1.5">
                            {msg.sites.map(w => <MiniCard key={w.id} w={w} />)}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      className="px-3.5 py-2.5 rounded-2xl rounded-tr-sm text-white text-sm leading-relaxed max-w-[80%]"
                      style={{ background: 'linear-gradient(135deg, #8b7ec8, #b07cc8)' }}
                    >
                      {msg.text}
                    </div>
                  )}
                </div>
              ))}

              {/* Loading dots */}
              {loading && (
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-lg bg-lavender-100 border border-lavender-200 flex items-center justify-center text-sm flex-shrink-0">🤖</div>
                  <div className="px-3.5 py-3 rounded-2xl rounded-tl-sm bg-white border border-gray-100 shadow-sm flex items-center gap-1">
                    {[0, 1, 2].map(j => (
                      <motion.div
                        key={j}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.55, repeat: Infinity, delay: j * 0.12 }}
                        className="w-1.5 h-1.5 rounded-full bg-lavender-400"
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick chips */}
            {showChips && (
              <div className="px-3 pb-2 flex-shrink-0">
                <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
                  {QUICK_CHIPS.map(({ label, query }) => (
                    <motion.button
                      key={label}
                      onClick={() => send(query)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full border transition-colors"
                      style={{ background: '#f0ebff', color: '#7261b0', borderColor: '#ddd7f8' }}
                    >
                      {label}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="px-3 pb-3 pt-2 border-t border-gray-100 flex-shrink-0">
              <form onSubmit={e => { e.preventDefault(); send() }} className="flex gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask me anything…"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-lavender-400 transition-colors"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white disabled:opacity-40 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8b7ec8, #b07cc8)' }}
                >
                  <PaperPlaneTilt weight="fill" size={16} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
