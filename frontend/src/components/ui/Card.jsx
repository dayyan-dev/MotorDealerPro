import React from 'react'
import { motion } from 'framer-motion'

const variantClasses = {
  default: 'bg-white shadow-sm',
  glass: 'glass',
  elevated: 'bg-white shadow-xl',
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

function Card({
  children,
  variant = 'default',
  padding = 'md',
  image,
  imageAlt = '',
  hoverable = false,
  className = '',
  ...props
}) {
  const content = (
    <div
      className={`
        rounded-2xl overflow-hidden transition-all duration-300 ease-out
        ${variantClasses[variant]}
        ${paddingClasses[padding]}
        ${className}
      `}
      {...props}
    >
      {image && (
        <div className="w-full overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-48 object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div>{children}</div>
    </div>
  )

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {content}
      </motion.div>
    )
  }

  return content
}

export default Card
