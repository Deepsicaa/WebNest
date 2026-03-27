import React, { useState, useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

export default function CountUp({ target, suffix = '', duration = 1200 }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val,  setVal] = useState(0)

  useEffect(() => {
    if (!inView || !target) return
    const steps   = 45
    const stepVal = target / steps
    let current   = 0
    const timer   = setInterval(() => {
      current += stepVal
      if (current >= target) { setVal(target); clearInterval(timer) }
      else setVal(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{val}{suffix}</span>
}
