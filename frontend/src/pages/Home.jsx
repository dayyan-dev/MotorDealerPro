import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, FreeMode } from 'swiper/modules'
import { ArrowRight, ChevronLeft, ChevronRight, Star, Heart, Mail, Truck, Shield, RefreshCw, Headphones } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductCard from '../components/product/ProductCard'
import Skeleton from '../components/ui/Skeleton'
import { getProducts, getCategories, getBrands, getBanners, getSliders } from '../services/product'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/free-mode'

const PLACEHOLDER = 'https://placehold.co/1200x600?text=GhatakShop'

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionTitle({ title, subtitle, link, linkText = 'Shop Now' }) {
  return (
    <div className="flex items-end justify-between mb-10">
      <Reveal>
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">{title}</h2>
          {subtitle && <p className="text-gray-500 mt-2 text-sm md:text-base">{subtitle}</p>}
        </div>
      </Reveal>
      {link && (
        <Link to={link} className="text-sm font-semibold text-gray-900 hover:text-accent transition-colors hidden sm:flex items-center gap-1 group">
          {linkText}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  )
}

function HeroSkeleton() {
  return (
    <div className="relative min-h-[600px] flex items-center">
      <Skeleton className="absolute inset-0" />
      <div className="relative z-10 max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl space-y-4">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-16 w-full rounded-2xl" />
          <Skeleton className="h-16 w-3/4 rounded-2xl" />
          <Skeleton className="h-6 w-full rounded-lg" />
          <div className="flex gap-4 pt-2">
            <Skeleton className="h-14 w-40 rounded-2xl" />
            <Skeleton className="h-14 w-48 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroSlider({ slides }) {
  if (!slides.length) {
    return (
      <div className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'url(https://picsum.photos/seed/fallback/1920/1080)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
            <span className="inline-block px-4 py-1.5 bg-white/15 text-amber-300 rounded-full text-sm font-medium mb-6 backdrop-blur-md border border-white/15">
              Premium Collection
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-[1.1]">
              Discover Luxury <br /> <span className="text-amber-400">Redefined</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
              Experience premium shopping with GhatakShop. Curated collections of the finest products delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn btn-accent text-base px-8 py-3.5">Shop Now</Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-[600px]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        navigation={{ nextEl: '.hero-next', prevEl: '.hero-prev' }}
        loop
        effect="fade"
        speed={900}
        className="h-full min-h-[600px]"
      >
        {slides.map((slide, i) => {
          const bgImage = slide.image || slide.banner_image || PLACEHOLDER
          const title = slide.title || slide.subtitle || 'Premium Collection'
          const subtitle = slide.subtitle || slide.description || 'Experience the finest collection'
          return (
            <SwiperSlide key={slide.id || i}>
              <div className="relative min-h-[600px] flex items-center">
                <img
                  src={bgImage}
                  alt={title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                <div className="relative z-10 max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                  <motion.div
                    className="max-w-2xl"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                    key={`hero-${slide.id || i}-${i}`}
                  >
                    <span className="inline-block px-4 py-1.5 bg-white/15 text-amber-300 rounded-full text-sm font-medium mb-4 backdrop-blur-md border border-white/15">
                      {title}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-[1.1]">
                      {subtitle}
                    </h1>
                    <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-xl">
                      {slide.description || slide.subtitle || 'Explore our curated collection of premium products tailored for you.'}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Link to="/shop" className="btn btn-accent text-base px-8 py-3.5">
                        Shop Now <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                      <Link to="/categories" className="btn bg-white/10 backdrop-blur-md border border-white/25 text-white hover:bg-white/20 text-base px-8 py-3.5">
                        Explore Categories
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>
      <button className="hero-prev absolute left-4 top-1/2 -translate-y-1/2 z-20">
        <div className="w-11 h-11 bg-white/90 hover:bg-white backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl">
          <ChevronLeft className="w-5 h-5 text-gray-900" />
        </div>
      </button>
      <button className="hero-next absolute right-4 top-1/2 -translate-y-1/2 z-20">
        <div className="w-11 h-11 bg-white/90 hover:bg-white backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl">
          <ChevronRight className="w-5 h-5 text-gray-900" />
        </div>
      </button>
    </div>
  )
}

function CategoryCard({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ scale: 1.04, y: -4 }}
    >
      <Link
        to={`/categories?category=${category.slug}`}
        className="block bg-white rounded-3xl p-6 text-center group border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-400"
      >
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-gray-900 transition-colors duration-400">
          <svg className="w-7 h-7 text-gray-900 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="font-semibold text-sm text-gray-900 group-hover:text-accent transition-colors line-clamp-1">{category.name}</h3>
        <p className="text-xs text-gray-400 mt-1">{category.products_count || category.products?.length || 0} products</p>
      </Link>
    </motion.div>
  )
}

function CategoriesSection({ categories }) {
  if (!categories.length) return null
  return (
    <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionTitle title="Shop by Category" subtitle="Browse our curated categories" link="/categories" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {categories.slice(0, 10).map((cat, i) => (
          <CategoryCard key={cat.id} category={cat} index={i} />
        ))}
      </div>
    </section>
  )
}

function FeaturedProductsSection({ products }) {
  const slides = products.slice(0, 8)
  return (
    <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionTitle title="Trending Products" subtitle="Shop what's hot right now" link="/shop?featured=1" />
      <Reveal>
        <Swiper
          modules={[Navigation, FreeMode]}
          navigation={{ nextEl: '.featured-next', prevEl: '.featured-prev' }}
          freeMode={{ enabled: true, sticky: false }}
          spaceBetween={24}
          slidesPerView={1.2}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="!overflow-visible"
        >
          {slides.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="flex justify-end gap-3 mt-8">
          <button className="featured-prev w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-900 hover:text-gray-900 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="featured-next w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-900 hover:text-gray-900 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}

function BestSellersSection({ products }) {
  if (!products.length) return null
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Best Sellers" subtitle="Most loved by our customers" link="/shop?best_seller=1" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewArrivalsSection({ products }) {
  if (!products.length) return null
  return (
    <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionTitle title="New Arrivals" subtitle="Fresh drops just for you" link="/shop?sort=newest" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(0, 8).map((product, i) => (
          <Reveal key={product.id} delay={i * 0.08}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function BrandsSection({ brands }) {
  if (!brands.length) return null
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Trusted Brands" subtitle="Premium names you love" link="/brands" />
        <Reveal>
          <Swiper
            modules={[Navigation]}
            navigation={{ nextEl: '.brands-next', prevEl: '.brands-prev' }}
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{
              480: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 6 },
            }}
            className="!overflow-visible pb-4"
          >
            {brands.slice(0, 12).map((brand) => (
              <SwiperSlide key={brand.id}>
                <Link to={`/brands?brand=${brand.slug}`} className="block bg-white rounded-2xl p-5 text-center group border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300">
                  <div className="w-full aspect-square rounded-xl bg-gray-50 flex items-center justify-center mb-3 group-hover:shadow-md transition-shadow">
                    {brand.logo ? (
                      <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain p-2" />
                    ) : (
                      <span className="font-display font-bold text-2xl text-gray-300 group-hover:text-accent transition-colors">
                        {brand.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-accent transition-colors truncate">{brand.name}</p>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="flex justify-end gap-3 mt-6">
            <button className="brands-prev w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-900 hover:text-gray-900 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="brands-next w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-900 hover:text-gray-900 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FlashSaleSection() {
  const [timeLeft, setTimeLeft] = useState({ h: '05', m: '59', s: '59' })
  const endRef = useRef(null)
  const inView = useInView(endRef, { once: false })

  useEffect(() => {
    const target = Date.now() + 6 * 60 * 60 * 1000
    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      const totalSec = Math.floor(diff / 1000)
      setTimeLeft({
        h: String(Math.floor(totalSec / 3600)).padStart(2, '0'),
        m: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
        s: String(totalSec % 60).padStart(2, '0'),
      })
    }
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  const units = [
    { value: timeLeft.h, label: 'Hours' },
    { value: timeLeft.m, label: 'Minutes' },
    { value: timeLeft.s, label: 'Seconds' },
  ]

  return (
    <section ref={endRef} className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/20 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl" />
      </div>
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="inline-block px-4 py-1.5 bg-white/10 text-amber-300 rounded-full text-sm font-medium mb-4 backdrop-blur-md border border-white/15">
          Limited Time Offer
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
          Flash Sale — Up to <span className="text-amber-400">50% Off</span>
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          Grab our premium collection at unbeatable prices. Don't miss this exclusive limited-time offer!
        </p>
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-10">
          {units.map((u) => (
            <motion.div key={u.label} className="flex flex-col items-center">
              <motion.div
                className="w-16 sm:w-20 h-16 sm:h-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 flex items-center justify-center text-white shadow-xl"
                animate={inView ? { scale: [1, 1.05, 1] } : {}}
                transition={{ repeat: Infinity, duration: 1.5, delay: [0, 0.5, 1][['Hours', 'Minutes', 'Seconds'].indexOf(u.label)] * 0.5 }}
              >
                <span className="text-2xl sm:text-3xl font-bold tracking-tight">{u.value}</span>
              </motion.div>
              <span className="text-xs text-gray-400 mt-2 font-medium uppercase tracking-widest">{u.label}</span>
            </motion.div>
          ))}
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold text-base px-10 py-4 rounded-2xl transition-all shadow-lg shadow-amber-500/30"
          >
            Shop Flash Sale <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

function TestimonialsSection() {
  const reviews = [
    { id: 1, name: 'Sarah Johnson', text: 'Absolutely stunning products and fast delivery. The quality exceeded my expectations. Highly recommended for luxury shopping!', rating: 5, initials: 'SJ' },
    { id: 2, name: 'Michael Chen', text: 'GhatakShop has become my go-to for premium products. The curated selection is unmatched and customer service is top-notch.', rating: 5, initials: 'MC' },
    { id: 3, name: 'Emily Davis', text: 'The shopping experience was seamless. Beautifully packaged and delivered right on time. Worth every penny for the quality.', rating: 4, initials: 'ED' },
  ]

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">What Our Customers Say</h2>
            <p className="text-gray-500 max-w-2xl mx-auto mt-2">Real reviews from customers who love our products</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((review, i) => (
            <Reveal key={review.id} delay={i * 0.15}>
              <motion.div
                className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-400"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, si) => (
                    <Star key={si} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  {Array.from({ length: 5 - review.rating }).map((_, si) => (
                    <Star key={`empty-${si}`} className="w-5 h-5 text-gray-200" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed flex-grow mb-6 text-sm sm:text-base">"{review.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center text-white font-bold text-sm">
                    {review.initials}
                  </div>
                  <span className="font-semibold text-gray-900 text-sm">{review.name}</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'Free shipping on all orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure payment gateways' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '30 days return & exchange policy' },
    { icon: Headphones, title: '24/7 Support', desc: 'Dedicated support anytime you need' },
  ]

  return (
    <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">Why Choose Us</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-2">We deliver a premium shopping experience</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => {
          const Icon = feature.icon
          return (
            <Reveal key={feature.title} delay={i * 0.1}>
              <motion.div
                className="bg-white rounded-3xl p-6 sm:p-8 text-center border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-400 group"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-gray-900 transition-colors duration-400">
                  <Icon className="w-6 h-6 text-gray-900 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-base text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-60px' })

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }
    toast.success('Welcome to the GhatakShop family!')
    setEmail('')
    setIsFocused(false)
  }, [email])

  return (
    <section ref={sectionRef} className="py-16 sm:py-24">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative max-w-2xl mx-auto rounded-[2rem] overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/cubes.png)', backgroundSize: '30px' }} />
          <div className="relative z-10 p-8 sm:p-12 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-5 backdrop-blur-sm border border-white/15">
              <Mail className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2 tracking-tight">Stay in the Loop</h3>
            <p className="text-gray-300 mb-8 text-sm sm:text-base leading-relaxed">Subscribe for exclusive deals, new arrivals, and premium insights.</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <motion.div
                className="flex-grow relative"
                animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <input
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="your@email.com"
                  className="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-gray-400 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all backdrop-blur-sm text-sm sm:text-base"
                />
              </motion.div>
              <motion.button
                type="submit"
                className="relative overflow-hidden bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg whitespace-nowrap"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Subscribe <ArrowRight className="w-4 h-4" />
                </span>
              </motion.button>
            </form>
            <p className="text-xs text-gray-500 mt-4">No spam, unsubscribe anytime. We respect your privacy.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function InstagramGallery() {
  const images = [
    { seed: 'insta1', url: 'https://picsum.photos/seed/insta1/400/400' },
    { seed: 'insta2', url: 'https://picsum.photos/seed/insta2/400/400' },
    { seed: 'insta3', url: 'https://picsum.photos/seed/insta3/400/400' },
    { seed: 'insta4', url: 'https://picsum.photos/seed/insta4/400/400' },
    { seed: 'insta5', url: 'https://picsum.photos/seed/insta5/400/400' },
    { seed: 'insta6', url: 'https://picsum.photos/seed/insta6/400/400' },
  ]

  return (
    <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <Reveal>
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">Follow @GhatakShop</h2>
          <p className="text-gray-500 flex items-center justify-center gap-2 mt-2">
            <Heart className="w-4 h-4 text-rose-500" /> Shop in style & get inspired
          </p>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {images.map((img, i) => (
          <Reveal key={img.seed} delay={i * 0.1}>
            <motion.div
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <img
                src={img.url}
                alt={`GhatakShop gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                >
                  <Heart className="w-8 h-8 text-white drop-shadow-lg" />
                </motion.div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-gray-900 hover:text-accent font-medium transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            <Heart className="w-5 h-5" />
            Follow us on Instagram
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  const [banners, setBanners] = useState([])
  const [sliders, setSliders] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [products, setProducts] = useState([])
  const [bestSellers, setBestSellers] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [heroLoading, setHeroLoading] = useState(true)
  const [sectionLoading, setSectionLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setError(null)

    Promise.all([
      getBanners(),
      getSliders(),
      getProducts({ featured: true, limit: 8 }),
      getProducts({ best_seller: true, limit: 4 }),
      getProducts({ sort: 'newest', limit: 8 }),
      getCategories(),
      getBrands(),
    ])
      .then(([bannersRes, slidersRes, productsRes, bestRes, newRes, categoriesRes, brandsRes]) => {
        if (cancelled) return
        setBanners(bannersRes.data || bannersRes || [])
        setSliders(slidersRes.data || slidersRes || [])
        setProducts(productsRes.data || productsRes || [])
        setBestSellers(bestRes.data || bestRes || [])
        setNewArrivals(newRes.data || newRes || [])
        setCategories(categoriesRes.data || categoriesRes || [])
        setBrands(brandsRes.data || brandsRes || [])
        setHeroLoading(false)
        setSectionLoading(false)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err.message)
        setHeroLoading(false)
        setSectionLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  const heroSlides = banners.length ? banners : sliders.length ? sliders : []

  return (
    <div className="min-h-screen">
      {error && (
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl">{error}</div>
        </div>
      )}

      {heroLoading ? (
        <HeroSkeleton />
      ) : (
        <HeroSlider slides={heroSlides} />
      )}

      {sectionLoading ? (
        <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex items-end justify-between mb-10">
            <div>
              <Skeleton className="h-8 w-48 rounded-xl mb-2" />
              <Skeleton className="h-4 w-64 rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-16 w-16 mx-auto rounded-2xl" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-3 w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <CategoriesSection categories={categories} />
      )}

      <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <SectionTitle title="Trending Products" subtitle="Shop what's hot right now" link="/shop?featured=1" />
        {sectionLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/5] rounded-3xl" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-1/2 rounded-lg" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <FeaturedProductsSection products={products} />
        ) : (
          <Reveal><p className="text-center text-gray-400 py-12">No trending products found.</p></Reveal>
        )}
      </section>

      <WhyChooseUs />

      {sectionLoading ? (
        <section className="bg-white py-16 sm:py-24">
          <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="New Arrivals" subtitle="Fresh drops just for you" link="/shop?sort=newest" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[4/5] rounded-3xl" />
                  <Skeleton className="h-4 w-3/4 rounded-lg" />
                  <Skeleton className="h-4 w-1/2 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <NewArrivalsSection products={newArrivals} />
      )}

      {sectionLoading ? (
        <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <SectionTitle title="Best Sellers" subtitle="Most loved by our customers" link="/shop?best_seller=1" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/5] rounded-3xl" />
                <Skeleton className="h-4 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-1/2 rounded-lg" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <SectionTitle title="Best Sellers" subtitle="Most loved by our customers" link="/shop?best_seller=1" />
          {bestSellers.length > 0 ? (
            <BestSellersSection products={bestSellers} />
          ) : (
            <Reveal><p className="text-center text-gray-400 py-12">No best sellers yet. Check back soon!</p></Reveal>
          )}
        </section>
      )}

      <Reveal>
        <FlashSaleSection />
      </Reveal>

      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Top Brands" subtitle="Premium names you love" link="/brands" />
          {sectionLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="w-full aspect-square rounded-2xl" />
                  <Skeleton className="h-4 w-2/3 mx-auto rounded-lg" />
                </div>
              ))}
            </div>
          ) : (
            <BrandsSection brands={brands} />
          )}
        </div>
      </section>

      <TestimonialsSection />

      <InstagramGallery />

      <NewsletterSection />
    </div>
  )
}
