import { useRef, useEffect } from 'react'

const PALETTE = [
  [196, 184, 240],   // lavender
  [252, 213, 190],   // peach
  [196, 220, 252],   // sky
  [200, 240, 210],   // sage
  [252, 196, 220],   // pink
]

const CONNECT_DIST    = 110
const CONNECT_DIST_SQ = CONNECT_DIST * CONNECT_DIST  // avoid sqrt per pair

export default function ParticleField({ count = 35, opacity = 0.85 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w, h, animId, visible = true

    function resize() {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()

    /* ── Particles ── */
    const pts = Array.from({ length: count }, () => {
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      return {
        x:  Math.random() * w,
        y:  Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r:  Math.random() * 2 + 0.7,
        c,
      }
    })

    function draw() {
      if (!visible) { animId = requestAnimationFrame(draw); return }

      ctx.clearRect(0, 0, w, h)

      /* connections — squared distance, no sqrt */
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx  = pts[i].x - pts[j].x
          const dy  = pts[i].y - pts[j].y
          const dsq = dx * dx + dy * dy
          if (dsq < CONNECT_DIST_SQ) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(${pts[i].c.join(',')},${(1 - dsq / CONNECT_DIST_SQ) * 0.16})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      /* dots */
      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -4 || p.x > w + 4) p.vx *= -1
        if (p.y < -4 || p.y > h + 4) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.c.join(',')},0.7)`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    /* Pause animation when canvas scrolls out of view */
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting },
      { threshold: 0 }
    )
    observer.observe(canvas)

    const onResize = () => resize()
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      observer.disconnect()
    }
  }, [count])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
    />
  )
}
