import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className = '',
  ...props
}) {
  if (totalPages <= 1) return null

  const getPageNumbers = () => {
    const pages = []
    const leftSibling = Math.max(currentPage - siblingCount, 1)
    const rightSibling = Math.min(currentPage + siblingCount, totalPages)

    if (leftSibling > 1) pages.push(1)
    if (leftSibling > 2) pages.push('...')

    for (let i = leftSibling; i <= rightSibling; i++) {
      pages.push(i)
    }

    if (rightSibling < totalPages - 1) pages.push('...')
    if (rightSibling < totalPages) pages.push(totalPages)

    return pages
  }

  const pages = getPageNumbers()

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Pagination" {...props}>
      <motion.button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          inline-flex items-center gap-1 px-3 py-2 rounded-xl font-medium
          transition-all duration-300 ease-out
          disabled:opacity-40 disabled:cursor-not-allowed
          ${currentPage === 1 ? 'text-gray-300' : 'text-primary hover:bg-primary/5 border border-transparent hover:border-gray-200'}
        `}
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Prev</span>
      </motion.button>

      {pages.map((page, idx) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${idx}`} className="px-2 text-gray-400" aria-hidden="true">
              ...
            </span>
          )
        }

        const isActive = currentPage === page
        return (
          <motion.button
            key={page}
            onClick={() => onPageChange(page)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={false}
            animate={{
              backgroundColor: isActive ? 'var(--color-primary)' : 'transparent',
              color: isActive ? 'white' : 'var(--color-primary)',
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`
              relative w-10 h-10 rounded-xl flex items-center justify-center
              font-medium border transition-all duration-300 ease-out
              ${isActive ? 'border-primary shadow-lg shadow-primary/20' : 'border-transparent hover:border-gray-200'}
            `}
            aria-label={`Page ${page}`}
            aria-current={isActive ? 'page' : undefined}
          >
            {page}
          </motion.button>
        )
      })}

      <motion.button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          inline-flex items-center gap-1 px-3 py-2 rounded-xl font-medium
          transition-all duration-300 ease-out
          disabled:opacity-40 disabled:cursor-not-allowed
          ${currentPage === totalPages ? 'text-gray-300' : 'text-primary hover:bg-primary/5 border border-transparent hover:border-gray-200'}
        `}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </motion.button>
    </nav>
  )
}

export default Pagination
