import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from '@phosphor-icons/react'

const PX = { sm: 14, md: 20, lg: 24 }

export default function StarRating({ value = 0, onChange, readonly = false, size = 'md' }) {
  const [hovered, setHovered] = useState(0)
  const px = PX[size] ?? 20

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => {
        const filled = (readonly ? value : (hovered || value)) >= star
        return (
          <motion.button
            key={star}
            type="button"
            disabled={readonly}
            whileHover={!readonly ? { scale: 1.3 } : {}}
            whileTap={!readonly ? { scale: 0.9 } : {}}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            onClick={() => !readonly && onChange?.(star)}
            className={readonly ? 'cursor-default' : 'cursor-pointer'}
          >
            <Star
              weight={filled ? 'fill' : 'regular'}
              size={px}
              color={filled ? '#f9c540' : '#d8d2cb'}
            />
          </motion.button>
        )
      })}
    </div>
  )
}
