import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'New Arrivals', href: '/shop?sort=newest' },
    { label: 'Best Sellers', href: '/shop?best_seller=1' },
    { label: 'Sale', href: '/deals' },
    { label: 'Gift Cards', href: '/shop' },
  ],
  account: [
    { label: 'My Account', href: '/profile' },
    { label: 'Order History', href: '/orders' },
    { label: 'Wishlist', href: '/wishlist' },
    { label: 'Compare', href: '/compare' },
    { label: 'Addresses', href: '/addresses' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Size Guide', href: '/size-guide' },
  ],
  company: [
    { label: 'About Us', href: '/brands' },
    { label: 'Careers', href: '/brands' },
    { label: 'Press', href: '/brands' },
    { label: 'Privacy Policy', href: '/brands' },
    { label: 'Terms of Service', href: '/brands' },
  ],
}

function PaymentIcon({ name }) {
  return (
    <div className="w-10 h-6 rounded bg-gray-100 flex items-center justify-center border border-gray-200">
      <span className="text-[8px] font-bold text-gray-500 tracking-tight">{name}</span>
    </div>
  )
}

export default function Footer({ categories = [], brands = [] }) {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [emailSuccess, setEmailSuccess] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 300], [0, 1])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 400)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setEmailError('Please enter your email')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address')
      return
    }
    setEmailError('')
    setEmailSuccess(true)
    setEmail('')
    setTimeout(() => setEmailSuccess(false), 3000)
  }

  return (
    <footer className="relative bg-white border-t border-gray-200/80">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="col-span-2 lg:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
                  <span className="font-bold text-sm text-white">GH</span>
                </div>
                <span className="font-display text-lg font-bold text-gray-900 tracking-tight">
                  GhatakShop
                </span>
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
                Curating premium products for those who appreciate quality, design, and the finer things in life.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setEmailError('')
                    }}
                    placeholder="Enter your email"
                    className={`w-full h-11 pl-4 pr-10 rounded-xl bg-gray-50 border outline-none text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 ${
                      emailError
                        ? 'border-rose-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/10'
                        : 'border-gray-200 focus:border-gray-300 focus:ring-2 focus:ring-gray-500/10'
                    }`}
                    aria-label="Email for newsletter"
                    aria-invalid={!!emailError}
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
                    aria-label="Subscribe to newsletter"
                  >
                    <ArrowUp className="w-4 h-4 rotate-45" />
                  </button>
                </div>
                {emailError && (
                  <p className="text-xs text-rose-500" role="alert">
                    {emailError}
                  </p>
                )}
                {emailSuccess && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-emerald-600 flex items-center gap-1.5"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Thanks for subscribing!
                  </motion.p>
                )}
                <p className="text-xs text-gray-400">
                  Get 10% off your first order. No spam, unsubscribe anytime.
                </p>
              </form>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-5">
                Shop
              </h3>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gray-900 after:transition-all after:duration-300 group-hover:after:w-full">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-5">
                Account
              </h3>
              <ul className="space-y-3">
                {footerLinks.account.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gray-900 after:transition-all after:duration-300 group-hover:after:w-full">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-5">
                Support
              </h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gray-900 after:transition-all after:duration-300 group-hover:after:w-full">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-widest mb-5">
                Company
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 inline-flex items-center group"
                    >
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gray-900 after:transition-all after:duration-300 group-hover:after:w-full">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-gray-200/80">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} GhatakShop. All rights reserved.
            </p>

            <div className="flex items-center gap-3">
              <PaymentIcon name="VISA" />
              <PaymentIcon name="MC" />
              <PaymentIcon name="PP" />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-400 flex items-center gap-1.5">
              Made with <span className="text-rose-500">Love</span> in India
            </p>

            <div className="flex items-center gap-5">
              {[
                { label: 'Instagram' },
                { label: 'Facebook' },
                { label: 'Twitter' },
                { label: 'YouTube' },
              ].map(({ label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-gray-400 hover:text-gray-900 transition-all duration-200 hover:scale-110"
                  onClick={(e) => e.preventDefault()}
                >
                  <span className="sr-only">{label}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
