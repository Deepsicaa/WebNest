import React from 'react'

const SIZES = { xs: 28, sm: 32, md: 36, lg: 44 }

/**
 * WebNest icon mark — a globe (web) over a nest.
 * size: 'xs' | 'sm' | 'md' (default) | 'lg'
 */
export default function WebNestLogo({ size = 'md', className = '' }) {
  const px = SIZES[size] ?? 36

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WebNest logo"
    >
      <defs>
        <linearGradient id="wn-bg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b7ec8" />
          <stop offset="1" stopColor="#e8784e" />
        </linearGradient>
        <filter id="wn-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Rounded gradient background */}
      <rect width="36" height="36" rx="10" fill="url(#wn-bg)" />

      {/* ── Globe (Web) ── */}
      {/* Outer ring */}
      <circle cx="18" cy="13" r="6.2" stroke="white" strokeWidth="1.7" opacity="0.95" />
      {/* Equator arc — upper bulge */}
      <path
        d="M11.8 13 Q15 10 18 13 Q21 16 24.2 13"
        stroke="white" strokeWidth="1.1" fill="none" opacity="0.75"
      />
      {/* Equator arc — lower bulge */}
      <path
        d="M11.8 13 Q15 16 18 13 Q21 10 24.2 13"
        stroke="white" strokeWidth="1.1" fill="none" opacity="0.75"
      />
      {/* Prime meridian */}
      <line x1="18" y1="6.8" x2="18" y2="19.2" stroke="white" strokeWidth="1" opacity="0.5" />
      {/* Top latitude arc */}
      <path
        d="M14 9.5 Q18 8 22 9.5"
        stroke="white" strokeWidth="0.9" fill="none" opacity="0.45"
      />

      {/* ── Nest ── */}
      {/* Arc 1 — widest */}
      <path
        d="M5.5 25 Q18 19 30.5 25"
        stroke="white" strokeWidth="2.2" fill="none" strokeLinecap="round"
        filter="url(#wn-glow)"
      />
      {/* Arc 2 — mid */}
      <path
        d="M8 28.5 Q18 22.5 28 28.5"
        stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.78"
      />
      {/* Arc 3 — innermost */}
      <path
        d="M11 32 Q18 27 25 32"
        stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.48"
      />
    </svg>
  )
}
