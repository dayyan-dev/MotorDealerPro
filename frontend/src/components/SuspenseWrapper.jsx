import React from 'react'
import { motion } from 'framer-motion'
import Skeleton from './ui/Skeleton.jsx'

function SuspenseWrapper({ children, fallback, label = 'Loading...' }) {
  return (
    <React.Suspense
      fallback={
        fallback || (
          <div className="flex flex-col items-center justify-center p-8 py-16 min-h-[200px] gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-10 h-10 border-4 border-gray-200 border-t-accent rounded-full"
            />
            <p className="text-sm text-gray-500">{label}</p>
            <div className="flex flex-col gap-2 w-full max-w-xs">
              <Skeleton variant="text" className="w-full" />
              <Skeleton variant="text" className="w-3/4" />
            </div>
          </div>
        )
      }
    >
      {children}
    </React.Suspense>
  )
}

export default SuspenseWrapper
