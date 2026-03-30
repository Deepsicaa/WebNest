import React from 'react'
import logo from '../assets/webnest_logo.png'

const SIZES = { xs: 40, sm: 56, md: 72, lg: 96 }

export default function WebNestLogo({ size = 'md', className = '' }) {
  const px = SIZES[size] ?? 72

  return (
    <img
      src={logo}
      alt="WebNest logo"
      width={px}
      height={px}
      className={className}
      style={{ objectFit: 'contain', mixBlendMode: 'multiply' }}
    />
  )
}
