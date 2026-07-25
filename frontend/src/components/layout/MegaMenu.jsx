import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCategories, getBrands } from '../../services/product'
import { ChevronRight } from 'lucide-react'

function MegaMenu({ isOpen, onClose }) {
  const { data: categoriesRes = {}, isLoading: categoriesLoading } = useQuery({
    queryKey: ['public', 'categories'],
    queryFn: getCategories,
    staleTime: 10 * 60 * 1000,
  })

  const { data: brandsRes = {}, isLoading: brandsLoading } = useQuery({
    queryKey: ['public', 'brands'],
    queryFn: getBrands,
    staleTime: 10 * 60 * 1000,
  })

  const categories = Array.isArray(categoriesRes?.data) ? categoriesRes.data : Array.isArray(categoriesRes) ? categoriesRes : []
  const brands = Array.isArray(brandsRes?.data) ? brandsRes.data : Array.isArray(brandsRes) ? brandsRes : []

  const menuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: 'easeOut',
        staggerChildren: 0.03,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.15, ease: 'easeIn' },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="absolute top-full left-0 right-0 z-50"
          style={{ transformOrigin: 'top center' }}
          onMouseEnter={() => {}}
          onMouseLeave={onClose}
        >
          <div className="bg-white border-b border-gray-200 shadow-xl">
            <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Browse Categories
                    </h3>
                    <Link
                      to="/categories"
                      onClick={onClose}
                      className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1"
                    >
                      View All <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                  {categoriesLoading ? (
                    <div className="grid grid-cols-4 gap-4">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="h-10 bg-gray-50 rounded-lg animate-pulse" />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-1">
                      {categories.slice(0, 12).map((category, index) => (
                        <motion.div key={category.id || index} variants={itemVariants}>
                          <Link
                            to={`/shop?category=${category.slug || category.id}`}
                            onClick={onClose}
                            className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                          >
                            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                              {category.icon ? (
                                <img
                                  src={category.icon}
                                  alt={category.name}
                                  className="w-4 h-4 object-contain"
                                />
                              ) : (
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-gray-900 transition-colors" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate group-hover:text-gray-600 transition-colors">
                                {category.name}
                              </p>
                              {category.product_count !== undefined && (
                                <p className="text-xs text-gray-400">
                                  {category.product_count} items
                                </p>
                              )}
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="col-span-4 space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                      Featured Brands
                    </h3>
                    {brandsLoading ? (
                      <div className="grid grid-cols-3 gap-2">
                        {Array.from({ length: 6 }).map((_, i) => (
                          <div key={i} className="h-14 bg-gray-50 rounded-lg animate-pulse" />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2">
                        {brands.slice(0, 6).map((brand) => (
                          <motion.div key={brand.id} variants={itemVariants}>
                            <Link
                              to={`/shop?brand=${brand.slug || brand.id}`}
                              onClick={onClose}
                              className="group flex items-center justify-center h-14 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-200"
                            >
                              {brand.logo ? (
                                <img
                                  src={brand.logo.startsWith('http') ? brand.logo : `${brand.logo}`}
                                  alt={brand.name}
                                  className="max-h-5 max-w-full object-contain opacity-60 group-hover:opacity-100 transition-opacity"
                                />
                              ) : (
                                <span className="text-xs font-medium text-gray-500 truncate px-2">
                                  {brand.name}
                                </span>
                              )}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  <motion.div variants={itemVariants}>
                    <Link
                      to="/deals"
                      onClick={onClose}
                      className="block relative h-32 rounded-xl overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 group-hover:from-gray-800 group-hover:to-gray-600 transition-all duration-500" />
                      <div className="relative p-5 flex flex-col justify-end h-full">
                        <p className="text-xs font-medium text-gray-300 mb-1">Limited Time</p>
                        <p className="text-lg font-bold text-white">Up to 50% Off</p>
                        <p className="text-sm text-gray-400 mt-1">Shop the sale collection</p>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MegaMenu
