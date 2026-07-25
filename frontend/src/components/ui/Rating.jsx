import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

function Rating({
  value = 0,
  max = 5,
  onChange,
  readOnly = false,
  size = 24,
  allowHalf = false,
  className = '',
  ...props
}) {
  const [hoverValue, setHoverValue] = useState(null)
  const displayValue = readOnly ? value : (hoverValue ?? value)

  const handleMouseMove = (e, index) => {
    if (readOnly || !onChange || !allowHalf) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const half = x < rect.width / 2
    setHoverValue(index + (half ? 0.5 : 1))
  }

  const handleMouseLeave = () => {
    if (readOnly || !onChange) return
    setHoverValue(null)
  }

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={`Rating: ${value} out of ${max}`}
      {...props}
    >
      {[...Array(max)].map((_, i) => {
        const fillPercentage = Math.min(Math.max((displayValue - i) * 100, 0), 100)

        if (readOnly) {
          return (
            <div key={i} className="relative inline-flex" style={{ width: size, height: size }}>
              <Star className="text-gray-200" size={size} fill="currentColor" aria-hidden="true" />
              {fillPercentage > 0 && (
                <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercentage}%` }}>
                  <Star className="text-warning" size={size} fill="currentColor" aria-hidden="true" />
                </div>
              )}
            </div>
          )
        }

        return (
          <motion.button
            key={i}
            type="button"
            onClick={() => onChange(allowHalf && hoverValue ? hoverValue : i + 1)}
            onMouseMove={(e) => handleMouseMove(e, i)}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-0.5 rounded-md focus:outline-none focus:ring-2 focus:ring-accent/30"
            aria-label={`Rate ${i + 1} out of ${max}`}
            tabIndex={readOnly ? -1 : 0}
          >
            <Star className="text-gray-200" size={size} fill="currentColor" />
            {fillPercentage > 0 && (
              <motion.div
                className="absolute inset-0 overflow-hidden"
                initial={false}
                animate={{ width: `${fillPercentage}%` }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <Star className="text-warning" size={size} fill="currentColor" />
              </motion.div>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

export default Rating
