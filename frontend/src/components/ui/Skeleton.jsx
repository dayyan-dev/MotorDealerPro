import React from 'react'

function Skeleton({
  variant = 'rectangular',
  className = '',
  width,
  height,
  ...props
}) {
  const variantClasses = {
    text: 'skeleton-text',
    circular: 'skeleton-circular',
    rectangular: 'skeleton-rectangular',
  }

  return (
    <div
      className={`skeleton ${variantClasses[variant]} ${className}`}
      style={width || height ? { width, height } : undefined}
      aria-hidden="true"
      {...props}
    />
  )
}

export default Skeleton
