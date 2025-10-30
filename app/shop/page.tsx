'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Filter, Search, Star, Heart, Shield, Zap, Target, Award, Check, X } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { CartSidebar } from '../components/CartSidebar'
import Header from '../../components/Header'

const products = [
  {
    id: 'fx3',
    name: 'Dentrax FX3',
    tagline: 'Floss with Power. Smile with Confidence.',
    price: 55,
    originalPrice: 75,
    image: '/images/FX3.webp',
    rating: 4.8,
    reviews: 1247,
    highlights: [
      '3 Pressure Modes: Soft • Normal • Power',
      '300 ml Tank for continuous cleaning',
      '360° Rotating Nozzle',
      'Type-C Fast Charging (2000 mAh ≈ 30 days)',
      'IPX7 Waterproof',
      'CE / RoHS Certified'
    ],
    description: 'Experience deep precision cleaning with Dentrax FX3. Its high-pressure micro-pulses remove plaque and debris from hard-to-reach areas — gentle on gums, tough on bacteria.',
    longDescription: {
      overview: 'The Dentrax FX3 represents the pinnacle of at-home water flossing technology. Engineered with medical-grade precision and powered by advanced micro-pump technology, it delivers professional-level cleaning results in the comfort of your home.',
      features: [
        'Advanced Micro-Pump Technology: Delivers up to 2000 pulses per minute for superior plaque removal',
        'Smart Pressure Control: Automatically adjusts water pressure based on your selected mode',
        '360° Rotating Nozzle: Easily reaches all areas of your mouth for comprehensive cleaning',
        'Large 300ml Reservoir: Continuous cleaning without frequent refills',
        'Type-C Fast Charging: Full charge in just 4 hours, lasts up to 30 days on a single charge',
        'IPX7 Waterproof Design: Safe for bathroom use and easy cleaning',
        'Multiple Pressure Modes: Soft, Normal, and Power settings for different needs',
        'Quiet Operation: Advanced noise reduction technology for peaceful cleaning'
      ],
      benefits: [
        'Removes up to 99.9% of plaque from treated areas',
        'Reduces gingivitis by up to 53% when used consistently',
        'Improves gum health and reduces bleeding',
        'Prevents cavities and tooth decay',
        'Freshens breath naturally',
        'Easy to use for the whole family'
      ],
      specifications: {
        'Water Pressure': 'Up to 120 PSI',
        'Pulse Rate': '1200-2000 pulses/min',
        'Battery Life': '30 days per charge',
        'Charging Time': '4 hours',
        'Water Tank': '300ml',
        'Weight': '280g',
        'Dimensions': '8.5 x 4.2 x 21.5 cm',
        'Certifications': 'CE, RoHS, FDA Listed'
      },
      usage: 'Fill the reservoir with lukewarm water, select your preferred pressure mode, and gently guide the nozzle along your gumline. Use for 1-2 minutes per session, ideally after brushing. Replace nozzle every 3-6 months for optimal performance.'
    },
    icon: Shield,
    color: 'from-blue-500 to-cyan-600',
    featured: true,
    inStock: true,
    category: 'Water Flosser'
  },
  {
    id: 'tb3-pro',
    name: 'Dentrax TB3 Pro',
    tagline: 'Professional Cleaning. Everyday Comfort.',
    price: 45,
    originalPrice: 60,
    image: '/images/TB3PRO.webp',
    rating: 4.7,
    reviews: 892,
    highlights: [
      '40,000 Sonic Vibrations per Minute',
      '4 Modes: Clean • White • Polish • Massage',
      'Smart Pressure Sensor',
      'IPX7 Waterproof',
      '30-Day Battery Life • USB-C Charging',
      'Replaceable Brush Heads'
    ],
    description: 'Designed for precision and comfort, TB3 Pro adapts to your brushing style. Smart sensors protect your gums while sonic vibrations ensure a deeper, brighter clean.',
    longDescription: {
      overview: 'The Dentrax TB3 Pro combines professional-grade sonic technology with intelligent sensors to deliver a personalized brushing experience. Its advanced algorithms adapt to your brushing habits while providing optimal cleaning performance.',
      features: [
        '40,000 Sonic Vibrations: Professional-grade cleaning power for superior plaque removal',
        'Smart Pressure Sensor: Automatically reduces power if you brush too hard',
        '4 Cleaning Modes: Clean, White, Polish, and Massage for different oral care needs',
        '30-Day Battery Life: Powerful lithium-ion battery with USB-C charging',
        'IPX7 Waterproof: Fully submersible for easy cleaning',
        'Replaceable Brush Heads: Multiple head types available for different needs',
        'Smart Timer: 2-minute timer with 30-second quadrant alerts',
        'Travel Case: Protective case included for safe storage and travel'
      ],
      benefits: [
        'Removes up to 10x more plaque than manual brushing',
        'Clinically proven to reduce gingivitis by up to 100%',
        'Whitens teeth naturally over time',
        'Massages gums for improved circulation',
        'Prevents enamel erosion with smart pressure control',
        'Travel-friendly design for on-the-go oral care'
      ],
      specifications: {
        'Vibration Speed': '40,000 strokes/min',
        'Battery Life': '30 days per charge',
        'Charging Time': '2 hours',
        'Weight': '120g (without brush head)',
        'Dimensions': '2.5 x 2.5 x 23 cm',
        'Brush Heads': '2 included (additional heads sold separately)',
        'Certifications': 'CE, RoHS, FDA Listed'
      },
      usage: 'Wet the brush head and apply a pea-sized amount of toothpaste. Select your preferred mode and gently guide the brush head along your teeth at a 45-degree angle. Brush for 2 minutes, spending 30 seconds per quadrant. Replace brush head every 3 months.'
    },
    icon: Zap,
    color: 'from-purple-500 to-indigo-600',
    featured: false,
    inStock: true,
    category: 'Sonic Toothbrush'
  },
  {
    id: 'tb3-light',
    name: 'Dentrax TB3 Light',
    tagline: 'Lightweight. Powerful. Travel-Ready.',
    price: 35,
    originalPrice: 40,
    image: '/images/TP3LIGHT.jpg',
    rating: 4.6,
    reviews: 654,
    highlights: [
      '30,000 Sonic Vibrations per Minute',
      '2 Modes: Standard • Gentle',
      '20-Day Battery Life',
      'IPX7 Waterproof',
      'Compact Travel Case Included'
    ],
    description: 'Small in size, big in performance. TB3 Light is designed for travel, offering effortless cleaning wherever you go — powered by Dentrax innovation.',
    longDescription: {
      overview: 'The Dentrax TB3 Light is the perfect companion for modern lifestyles. Despite its compact size, it delivers powerful sonic cleaning technology that rivals full-size toothbrushes, making it ideal for travel, business trips, and everyday portability.',
      features: [
        '30,000 Sonic Vibrations: Powerful cleaning in a compact design',
        'Dual Cleaning Modes: Standard and Gentle for different sensitivity levels',
        '20-Day Battery Life: Extended use between charges',
        'Ultra-Compact Design: 30% smaller than traditional toothbrushes',
        'IPX7 Waterproof: Safe for travel and bathroom use',
        'Travel Case Included: Protective storage with built-in charger',
        'Smart Timer: 2-minute brushing timer with pause function',
        'USB Charging: Universal charging for global travel'
      ],
      benefits: [
        'Professional cleaning results in a travel-friendly package',
        'Reduces plaque by up to 300% more than manual brushing',
        'Gentle on sensitive teeth and gums',
        'Perfect for business travel and frequent trips',
        'Easy to pack and carry in any bag',
        'Maintains oral health routine while traveling'
      ],
      specifications: {
        'Vibration Speed': '30,000 strokes/min',
        'Battery Life': '20 days per charge',
        'Charging Time': '2 hours',
        'Weight': '95g (with travel case)',
        'Dimensions': '2.2 x 2.2 x 20 cm (folded)',
        'Travel Case': 'Integrated with USB charging port',
        'Certifications': 'CE, RoHS, FDA Listed'
      },
      usage: 'The TB3 Light folds for compact storage. Unfold, wet the brush head, apply toothpaste, and select your mode. Brush for 2 minutes with the built-in timer. The travel case doubles as a charging station for ultimate convenience.'
    },
    icon: Target,
    color: 'from-green-500 to-emerald-600',
    featured: false,
    inStock: true,
    category: 'Travel Toothbrush'
  }
]

const categories = ['All', 'Water Flosser', 'Sonic Toothbrush', 'Travel Toothbrush']
const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Newest']

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('Featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [quickViewProduct, setQuickViewProduct] = useState<typeof products[0] | null>(null)
  const [showLongDescription, setShowLongDescription] = useState<typeof products[0] | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [isAddingToCart, setIsAddingToCart] = useState<string | null>(null)
  const { addItem, openCart, getTotalItems } = useCart()

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleAddToCart = async (product: typeof products[0]) => {
    setIsAddingToCart(product.id)
    
    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 600))
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    })
    
    setIsAddingToCart(null)
    showToast(`${product.name} added to cart!`, 'success')
    openCart()
  }

  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'Price: Low to High':
          return a.price - b.price
        case 'Price: High to Low':
          return b.price - a.price
        case 'Rating':
          return b.rating - a.rating
        default:
          return a.featured ? -1 : 1
      }
    })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-accent/15 to-blue-500/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-conic from-transparent via-primary/5 to-transparent rounded-full blur-2xl"></div>
      </div>

      {/* Modern Header */}
      <Header currentPage="shop" />

      {/* Modern Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Animated background elements */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              rotate: -360,
              scale: [1.1, 1, 1.1],
            }}
            transition={{
              rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute bottom-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20"
            >
              <Award className="w-4 h-4" />
              Professional Oral Care Collection
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
              Shop <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Premium</span> Devices
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Discover our complete range of clinically proven oral care devices, engineered for superior performance and lasting results.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-6 text-white/80"
            >
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Clinically Tested</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">FDA Approved</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">30-Day Guarantee</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Modern Filters and Search */}
      <section className="py-12 bg-white/80 backdrop-blur-md border-b border-white/20 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
                <input
                  type="text"
                  placeholder="Search premium products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="relative w-full pl-14 pr-6 py-4 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
                />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-4">
                {/* Category Filter */}
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <div className="relative">
                    <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="appearance-none pl-12 pr-10 py-3 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 text-gray-900 font-medium cursor-pointer"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Sort */}
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none px-6 pr-10 py-3 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all duration-300 text-gray-900 font-medium cursor-pointer"
                  >
                    {sortOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Filters Display */}
            {(selectedCategory !== 'All' || searchQuery) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 flex items-center gap-3 flex-wrap"
              >
                <span className="text-sm font-medium text-gray-600">Active filters:</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {selectedCategory}
                    <button
                      onClick={() => setSelectedCategory('All')}
                      className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    "{searchQuery}"
                    <button
                      onClick={() => setSearchQuery('')}
                      className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Modern Products Grid */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-primary to-secondary bg-clip-text text-transparent mb-4">
              Premium Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our complete range of professional-grade oral care devices
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color} rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>

                {/* Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 border border-white/50 backdrop-blur-sm">
                  {/* Product Image */}
                  <div className="relative h-72 bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={280}
                        height={280}
                        className="relative z-10 object-contain drop-shadow-lg"
                      />
                    </motion.div>

                    {/* Badges */}
                    {product.featured && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-lg z-20"
                      >
                        ⭐ Featured
                      </motion.div>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-2xl hover:bg-white transition-all duration-300 shadow-lg group-hover:shadow-xl z-20"
                    >
                      <Heart className="w-5 h-5 text-gray-600 group-hover:text-red-500 transition-colors" />
                    </motion.button>

                    {/* Stock Status */}
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                        product.inStock
                          ? 'bg-green-100/95 backdrop-blur-sm text-green-700 border border-green-200'
                          : 'bg-red-100/95 backdrop-blur-sm text-red-700 border border-red-200'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                        <span className="text-xs text-gray-500">({product.reviews})</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                      {product.tagline}
                    </p>

                    {/* Pricing */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-black text-primary">{product.price} JOD</span>
                      {product.originalPrice > product.price && (
                        <div className="flex flex-col">
                          <span className="text-lg text-gray-500 line-through">{product.originalPrice} JOD</span>
                          <span className="text-sm font-semibold text-green-600">
                            Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Key Features */}
                    <div className="space-y-3 mb-8">
                      {product.highlights.slice(0, 3).map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                          <span>{highlight}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAddToCart(product)}
                        disabled={isAddingToCart === product.id || !product.inStock}
                        className="flex-1 bg-gradient-to-r from-primary via-secondary to-primary text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden group relative"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        <span className="relative flex items-center justify-center gap-3">
                          {isAddingToCart === product.id ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                          ) : (
                            <>
                              <ShoppingCart className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                              Add to Cart
                            </>
                          )}
                        </span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setQuickViewProduct(product)}
                        className="px-6 py-4 border-2 border-primary/20 text-primary rounded-2xl hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 font-bold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                      >
                        <Award className="w-5 h-5" />
                        Description
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Modern Empty State */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No products found</h3>
                <p className="text-gray-600 mb-8">
                  Try adjusting your search criteria or browse our full collection
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                    setSortBy('Featured')
                  }}
                  className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Clear Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modern Newsletter Signup */}
      <section className="py-24 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Animated background elements */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
            scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            rotate: { duration: 35, repeat: Infinity, ease: 'linear' },
            scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="absolute bottom-10 right-10 w-48 h-48 bg-white/3 rounded-full blur-2xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20"
            >
              <Award className="w-4 h-4" />
              Stay Informed
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Join the <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Oral Care</span> Revolution
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Get exclusive access to new product launches, expert oral health tips, and special offers delivered to your inbox.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="max-w-md mx-auto"
            >
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl text-white placeholder-white/70 focus:ring-4 focus:ring-white/20 focus:border-white/40 focus:bg-white/20 transition-all duration-300 font-medium"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary px-8 py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-500 flex items-center gap-2"
                >
                  <Award className="w-5 h-5" />
                  Subscribe
                </motion.button>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-white/70 text-sm mt-4"
              >
                Join 50,000+ satisfied customers. Unsubscribe anytime.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap justify-center gap-6 mt-12 text-white/80"
            >
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Product Updates</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Expert Tips</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Exclusive Offers</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="relative">
                  <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden">
                    <Image
                      src={quickViewProduct.image}
                      alt={quickViewProduct.name}
                      width={500}
                      height={500}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{quickViewProduct.name}</h2>
                    <p className="text-xl text-primary font-semibold">{quickViewProduct.price} JOD</p>
                    {quickViewProduct.originalPrice > quickViewProduct.price && (
                      <p className="text-lg text-gray-500 line-through">{quickViewProduct.originalPrice} JOD</p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 ${i < Math.floor(quickViewProduct.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-gray-600">({quickViewProduct.reviews} reviews)</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-700 leading-relaxed">{quickViewProduct.description}</p>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Key Features</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {quickViewProduct.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                          <span className="text-gray-700">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6">
                    <button
                      onClick={() => {
                        addItem({
                          id: quickViewProduct.id,
                          name: quickViewProduct.name,
                          price: quickViewProduct.price,
                          image: quickViewProduct.image
                        })
                        openCart()
                        setQuickViewProduct(null)
                      }}
                      className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => setShowLongDescription(quickViewProduct)}
                      className="px-6 py-3 border-2 border-primary/20 text-primary rounded-lg hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
                    >
                      <Award className="w-5 h-5" />
                      Details
                    </button>
                    <button
                      onClick={() => setQuickViewProduct(null)}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Long Description Modal */}
      <AnimatePresence>
        {showLongDescription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowLongDescription(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative">
                <div className={`h-32 bg-gradient-to-r ${showLongDescription.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => setShowLongDescription(null)}
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h2 className="text-3xl font-bold mb-2">{showLongDescription.name}</h2>
                    <p className="text-white/90 text-lg">{showLongDescription.tagline}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-8rem)]">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Product Image */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-0">
                      <Image
                        src={showLongDescription.image}
                        alt={showLongDescription.name}
                        width={400}
                        height={400}
                        className="w-full h-auto object-contain rounded-2xl shadow-lg"
                      />
                      <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl">
                          <div className={`w-12 h-12 bg-gradient-to-r ${showLongDescription.color} rounded-xl flex items-center justify-center`}>
                            <showLongDescription.icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{showLongDescription.category}</p>
                            <p className="text-sm text-gray-600">Premium Quality</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-3xl font-bold text-primary">{showLongDescription.price} JOD</p>
                          {showLongDescription.originalPrice > showLongDescription.price && (
                            <p className="text-lg text-gray-500 line-through">{showLongDescription.originalPrice} JOD</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Information */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Overview */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-primary" />
                        </div>
                        Overview
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-lg">{showLongDescription.longDescription.overview}</p>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                          <Zap className="w-5 h-5 text-blue-500" />
                        </div>
                        Key Features
                      </h3>
                      <div className="grid grid-cols-1 gap-3">
                        {showLongDescription.longDescription.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                          <Heart className="w-5 h-5 text-green-500" />
                        </div>
                        Benefits
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {showLongDescription.longDescription.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                            <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                            <span className="text-gray-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Specifications */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                          <Shield className="w-5 h-5 text-purple-500" />
                        </div>
                        Specifications
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(showLongDescription.longDescription.specifications).map(([key, value], index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium text-gray-700">{key}:</span>
                            <span className="text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Usage Instructions */}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-orange-500" />
                        </div>
                        How to Use
                      </h3>
                      <div className="p-6 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                        <p className="text-gray-700 leading-relaxed">{showLongDescription.longDescription.usage}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-6 border-t border-gray-200">
                      <button
                        onClick={() => {
                          addItem({
                            id: showLongDescription.id,
                            name: showLongDescription.name,
                            price: showLongDescription.price,
                            image: showLongDescription.image
                          })
                          openCart()
                          setShowLongDescription(null)
                        }}
                        className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-4 px-8 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
                      >
                        <ShoppingCart className="w-6 h-6" />
                        Add to Cart - {showLongDescription.price} JOD
                      </button>
                      <button
                        onClick={() => setShowLongDescription(null)}
                        className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 font-semibold"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 right-4 z-50"
          >
            <div className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg ${
              toast.type === 'success' 
                ? 'bg-green-500 text-white' 
                : 'bg-red-500 text-white'
            }`}>
              {toast.type === 'success' ? (
                <Check className="w-5 h-5" />
              ) : (
                <X className="w-5 h-5" />
              )}
              <span className="font-semibold">{toast.message}</span>
              <button
                onClick={() => setToast(null)}
                className="ml-2 hover:bg-white/20 rounded-full p-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <CartSidebar />
    </div>
  )
}