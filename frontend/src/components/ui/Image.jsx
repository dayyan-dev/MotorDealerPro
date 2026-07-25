import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ImageOff } from 'lucide-react'

function Image({
  src,
  alt,
  placeholder,
  fallback,
  aspectRatio,
  className = '',
  objectFit = 'cover',
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    setIsLoaded(false)
    setHasError(false)
  }, [src])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '50px' }
    )
    if (imgRef.current) observer.observe(imgRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={imgRef}
      className={`
        relative overflow-hidden bg-gray-100
        ${className}
      `}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 skeleton" aria-hidden="true" />
      )}
      {hasError ? (
        fallback || (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
            <ImageOff className="w-10 h-10 mb-2" />
            <span className="text-sm">Image unavailable</span>
          </div>
        )
      ) : isInView ? (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 1.05 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`
            w-full h-full object-${objectFit}
            ${isLoaded ? 'opacity-100' : 'opacity-0'}
          `}
          {...props}
        />
      ) : null}
    </div>
  )
}

export default Image
