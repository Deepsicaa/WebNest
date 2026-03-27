import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Lenis from '@studio-freight/lenis'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import './index.css'

/* ── Lenis smooth-scroll provider ────────────────────────── */
function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration:    1.25,
      easing:      t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch:   false,
    })

    let id
    function raf(time) { lenis.raf(time); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)

    /* expose globally so anchor links work */
    window.__lenis = lenis

    return () => { lenis.destroy(); cancelAnimationFrame(id) }
  }, [])

  return children
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SmoothScroll>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background:   '#fff',
                color:        '#2d2926',
                border:       '1px solid #e8e2da',
                borderRadius: '14px',
                boxShadow:    '0 4px 20px rgba(45,41,38,0.1)',
                fontFamily:   'Inter, sans-serif',
                fontSize:     '0.875rem',
              },
              success: { iconTheme: { primary: '#8b7ec8', secondary: '#fff' } },
              error:   { iconTheme: { primary: '#ed4d77', secondary: '#fff' } },
            }}
          />
        </SmoothScroll>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
