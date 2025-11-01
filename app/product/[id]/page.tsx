'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Heart, Shield, Truck, RotateCcw, Award, Check, Star, ChevronDown, Package, Zap, Droplets } from 'lucide-react'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import { useCart } from '../../contexts/CartContext'
import { CartSidebar } from '../../components/CartSidebar'

// Fallback product data
const fallbackProducts = [
  {
    id: 'fx3',
    name: 'Dentrax FX3',
    tagline: 'Floss with Power. Smile with Confidence.',
    price: 89,
    originalPrice: 128,
    image: '/images/FX3.webp',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    category: 'Water Flosser',
    sku: 'DEN-FX3-001',
    warranty: '24 months',
    shipping: 'Free shipping on orders over JD 50',
    gallery: ['/images/FX3.webp', '/images/fx3.2.webp'],
    highlights: [
      '3 Pressure Modes: Soft • Normal • Power',
      '300 ml Tank for continuous cleaning',
      '360° Rotating Nozzle',
      'Type-C Fast Charging (2000 mAh ≈ 30 days)',
      'IPX7 Waterproof',
      'CE / RoHS Certified'
    ],
    description: 'Experience deep precision cleaning with Dentrax FX3. Its high-pressure micro-pulses remove plaque and debris from hard-to-reach areas — gentle on gums, tough on bacteria.',
    longDescription: 'The Dentrax FX3 Water Flosser is engineered to provide superior oral cleaning through advanced water pulse technology. With 1400 pulses per minute and adjustable pressure settings, it effectively removes plaque, food particles, and bacteria from hard-to-reach areas that traditional brushing misses.',
    features: [
      {
        title: 'Professional Cleaning Power',
        description: 'Removes up to 99.9% of plaque from treated areas',
        icon: Zap
      },
      {
        title: 'Multiple Cleaning Modes',
        description: '5 modes: Normal, Soft, Pulse, Point, DIY - suitable for all needs',
        icon: Droplets
      },
      {
        title: 'Large Water Tank',
        description: '300ml capacity provides 90 seconds of continuous use',
        icon: Package
      },
      {
        title: 'Long Battery Life',
        description: 'Up to 30 days on a single charge with USB-C fast charging',
        icon: Award
      }
    ],
    benefits: [
      'Reduces gum bleeding and inflammation by up to 93%',
      'Removes 99.9% more plaque than brushing alone',
      'Improves gum health in just 14 days',
      'Perfect for braces, implants, and bridges',
      'Freshens breath by removing bacteria',
      'Gentle on sensitive teeth and gums'
    ],
    specifications: {
      'Water Pressure': '30-120 PSI',
      'Pulses Per Minute': '1400',
      'Water Tank Capacity': '300ml',
      'Battery Life': 'Up to 30 days',
      'Charging Time': '4 hours',
      'Waterproof Rating': 'IPX7',
      'Weight': '320g',
      'Dimensions': '8 x 7 x 22 cm',
      'Included Items': 'FX3 Unit, 5 Jet Tips, USB-C Cable, User Manual',
      'Warranty': '24 months',
      'Certifications': 'CE, RoHS, FDA Listed'
    },
    inBox: [
      '1 x FX3 Water Flosser',
      '5 x Standard Jet Tips',
      '2 x Orthodontic Tips',
      '1 x Tongue Cleaner Tip',
      '1 x USB-C Charging Cable',
      '1 x User Manual & Warranty Card'
    ],
    usage: 'Fill the water tank with lukewarm water. Select your preferred mode and pressure level. Lean over the sink and place the tip in your mouth. Turn on the device and guide the water jet along the gumline and between teeth. Use for 60-90 seconds daily.',
    testimonials: [
      {
        name: 'Dr. Sarah Mitchell',
        role: 'Dentist, 15 years experience',
        rating: 5,
        text: 'I recommend the Dentrax FX3 to all my patients. It\'s the most effective water flosser I\'ve tested, with professional-grade cleaning power.',
        verified: true
      },
      {
        name: 'Ahmad Khalil',
        role: 'Verified Buyer',
        rating: 5,
        text: 'Amazing product! My gums stopped bleeding after just one week of use. The battery life is incredible.',
        verified: true,
        date: '2 weeks ago'
      },
      {
        name: 'Layla Hassan',
        role: 'Verified Buyer',
        rating: 4,
        text: 'Very effective for cleaning between teeth. The different modes are great for different sensitivities.',
        verified: true,
        date: '1 month ago'
      }
    ],
    faqs: [
      {
        question: 'How often should I use the FX3?',
        answer: 'For best results, use the FX3 once or twice daily, preferably after brushing your teeth.'
      },
      {
        question: 'Can I use it with braces?',
        answer: 'Yes! The FX3 is excellent for cleaning around braces, implants, and bridges. Use the orthodontic tip for best results.'
      },
      {
        question: 'Is it suitable for sensitive gums?',
        answer: 'Absolutely. Start with the Soft mode and gradually increase pressure as your gums become healthier.'
      },
      {
        question: 'How long does the battery last?',
        answer: 'The FX3 provides up to 30 days of use on a single charge when used twice daily.'
      },
      {
        question: 'What\'s included in the warranty?',
        answer: 'All Dentrax products come with a 24-month manufacturer warranty covering defects in materials and workmanship.'
      }
    ]
  },
  {
    id: 'tb3-pro',
    name: 'Dentrax TB3 Pro',
    tagline: 'Precision Brushing. Intelligent Care.',
    price: 44.5,
    originalPrice: 89,
    image: '/images/TB3PRO.webp',
    rating: 4.7,
    reviews: 892,
    inStock: true,
    category: 'Sonic Toothbrush',
    sku: 'DEN-TB3P-001',
    warranty: '24 months',
    shipping: 'Free shipping on orders over JD 50',
    gallery: ['/images/TB3PRO.webp', '/images/TB3.2.jpeg', '/images/TB3.3.webp'],
    highlights: [
      '40,000 Sonic Vibrations per Minute',
      '4 Modes: Clean • White • Polish • Massage',
      'Smart Pressure Sensor',
      'IPX7 Waterproof',
      '30-Day Battery Life • USB-C Charging',
      'Replaceable Brush Heads'
    ],
    description: 'Designed for precision and comfort, TB3 Pro adapts to your brushing style. Smart sensors protect your gums while sonic vibrations ensure a deeper, brighter clean.',
    longDescription: 'The Dentrax TB3 Pro combines professional-grade sonic technology with intelligent sensors to deliver a personalized brushing experience. Its advanced algorithms adapt to your brushing habits while providing optimal cleaning performance.',
    features: [
      {
        title: 'Professional Sonic Power',
        description: '40,000 vibrations per minute for superior plaque removal',
        icon: Zap
      },
      {
        title: 'Smart Pressure Sensor',
        description: 'Automatically reduces power if you brush too hard to protect gums',
        icon: Shield
      },
      {
        title: '4 Cleaning Modes',
        description: 'Clean, White, Polish, and Massage for different oral care needs',
        icon: Award
      },
      {
        title: 'Long Battery Life',
        description: '30 days on a single charge with USB-C fast charging',
        icon: Package
      }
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
      'Waterproof Rating': 'IPX7',
      'Certifications': 'CE, RoHS, FDA Listed',
      'Warranty': '24 months',
      'Included Items': 'TB3 Pro Unit, 2 Brush Heads, USB-C Cable, Travel Case, User Manual'
    },
    inBox: [
      '1 x TB3 Pro Sonic Toothbrush',
      '2 x Replaceable Brush Heads',
      '1 x USB-C Charging Cable',
      '1 x Travel Case',
      '1 x User Manual & Warranty Card'
    ],
    usage: 'Wet the brush head and apply a pea-sized amount of toothpaste. Select your preferred mode and gently guide the brush head along your teeth at a 45-degree angle. Brush for 2 minutes, spending 30 seconds per quadrant. Replace brush head every 3 months.',
    testimonials: [
      {
        name: 'Dr. Ahmad Mansour',
        role: 'Dentist, 12 years experience',
        rating: 5,
        text: 'The TB3 Pro is exceptional. The smart pressure sensor really helps patients who tend to brush too hard. Highly recommended.',
        verified: true
      },
      {
        name: 'Sara Ali',
        role: 'Verified Buyer',
        rating: 5,
        text: 'Best toothbrush I\'ve ever used! My teeth feel cleaner and my dentist noticed the improvement.',
        verified: true,
        date: '1 week ago'
      }
    ],
    faqs: [
      {
        question: 'How do I know which mode to use?',
        answer: 'Start with Clean mode for daily brushing. Use White mode for stain removal, Polish for a smooth finish, and Massage mode for gum care.'
      },
      {
        question: 'When should I replace the brush head?',
        answer: 'Replace the brush head every 3 months or sooner if bristles show wear.'
      },
      {
        question: 'Is it safe for sensitive teeth?',
        answer: 'Yes, the smart pressure sensor and multiple modes make it gentle on sensitive teeth and gums.'
      }
    ]
  },
  {
    id: 'tb3-light',
    name: 'Dentrax TB3 Light',
    tagline: 'Lightweight. Powerful. Travel-Ready.',
    price: 18.5,
    originalPrice: 39,
    image: '/images/tb3lite-package.png',
    rating: 4.6,
    reviews: 654,
    inStock: true,
    category: 'Travel Toothbrush',
    sku: 'DEN-TB3L-001',
    warranty: '24 months',
    shipping: 'Free shipping on orders over JD 50',
    gallery: ['/images/TP3LIGHT.jpg'],
    highlights: [
      '30,000 Sonic Vibrations per Minute',
      '2 Modes: Standard • Gentle',
      '20-Day Battery Life',
      'IPX7 Waterproof',
      'Compact Travel Case Included'
    ],
    description: 'Small in size, big in performance. TB3 Light is designed for travel, offering effortless cleaning wherever you go — powered by Dentrax innovation.',
    longDescription: 'The Dentrax TB3 Light is the perfect companion for modern lifestyles. Despite its compact size, it delivers powerful sonic cleaning technology that rivals full-size toothbrushes, making it ideal for travel, business trips, and everyday portability.',
    features: [
      {
        title: 'Compact Power',
        description: '30,000 sonic vibrations in ultra-portable design',
        icon: Zap
      },
      {
        title: 'Travel-Friendly',
        description: '30% smaller than traditional toothbrushes, fits anywhere',
        icon: Package
      },
      {
        title: 'Dual Modes',
        description: 'Standard and Gentle modes for different sensitivity levels',
        icon: Award
      },
      {
        title: 'Extended Battery',
        description: '20 days of use between charges',
        icon: Shield
      }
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
      'Waterproof Rating': 'IPX7',
      'Certifications': 'CE, RoHS, FDA Listed',
      'Warranty': '24 months',
      'Included Items': 'TB3 Light Unit, Travel Case with Charger, Brush Head, User Manual'
    },
    inBox: [
      '1 x TB3 Light Toothbrush',
      '1 x Brush Head',
      '1 x Travel Case with Integrated Charger',
      '1 x User Manual & Warranty Card'
    ],
    usage: 'The TB3 Light folds for compact storage. Unfold, wet the brush head, apply toothpaste, and select your mode. Brush for 2 minutes with the built-in timer. The travel case doubles as a charging station for ultimate convenience.',
    testimonials: [
      {
        name: 'Mohammed Ibrahim',
        role: 'Verified Buyer',
        rating: 5,
        text: 'Perfect for travel! I take it everywhere. The battery lasts my entire trip.',
        verified: true,
        date: '3 weeks ago'
      }
    ],
    faqs: [
      {
        question: 'How compact is it really?',
        answer: 'The TB3 Light folds to just 20cm and weighs only 95g, making it perfect for any bag or carry-on.'
      },
      {
        question: 'Does it compromise on power?',
        answer: 'Not at all! Despite its size, it delivers 30,000 vibrations per minute for thorough cleaning.'
      }
    ]
  }
]

export default function ProductDetailPage() {
  const params = useParams()
  const { addItem } = useCart()
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isInWishlist, setIsInWishlist] = useState(false)

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/products')
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Failed to fetch products:', error)
        // Use fallback products if API fails
        setProducts(fallbackProducts as any)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const product = products.find((p: any) => p.id === params.id)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-primary hover:underline">
            Return to Shop
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    setIsAddingToCart(true)
    setTimeout(() => {
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image
        })
      }
      setIsAddingToCart(false)
    }, 500)
  }

  const toggleWishlist = () => {
    setIsInWishlist(!isInWishlist)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-clean via-white to-light">
      <Header currentPage="shop" />

      {/* Breadcrumbs */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <Image
                  src={product.gallery[selectedImage]}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="w-full h-auto object-contain"
                  priority
                />
                {!product.inStock && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                <button
                  onClick={() => setSelectedImage(0)}
                  className="relative bg-gray-50 rounded-xl p-4 transition-all duration-200 border-2 border-primary shadow-lg scale-105"
                >
                  <Image
                    src={product.gallery[0]}
                    alt={`${product.name} view 1`}
                    width={100}
                    height={100}
                    className="w-full h-auto object-cover"
                  />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-gray-100">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">{product.warranty}</p>
                  <p className="text-xs text-gray-600">Warranty</p>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-gray-100">
                  <Truck className="w-8 h-8 text-medical mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">Free Shipping</p>
                  <p className="text-xs text-gray-600">Over JOD 50</p>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-md border border-gray-100">
                  <RotateCcw className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <p className="text-xs font-semibold text-gray-900">30-Day</p>
                  <p className="text-xs text-gray-600">Returns</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <p className="text-sm text-gray-600 mb-2">SKU: {product.sku}</p>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">{product.name}</h1>
                <p className="text-xl text-primary font-medium mb-4">{product.tagline}</p>
                
                {/* Rating */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/20">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-4xl font-bold text-primary">JD {product.price}</span>
                  {product.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through">JD {product.originalPrice}</span>
                  )}
                  {product.originalPrice && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">VAT included • {product.shipping}</p>
              </div>

              {/* Highlights */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {product.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-medical flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden bg-white shadow-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className="px-4 py-3 hover:bg-primary hover:text-white active:bg-primary/80 transition-all duration-200 font-bold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-700"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-6 py-3 font-bold text-gray-900 border-x-2 border-gray-300 bg-gray-50 min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 hover:bg-primary hover:text-white active:bg-primary/80 transition-all duration-200 font-bold text-gray-700"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAddingToCart}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-4 px-8 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-3"
                  >
                    {isAddingToCart ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <ShoppingCart className="w-6 h-6" />
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </>
                    )}
                  </button>
                  <button 
                    onClick={toggleWishlist}
                    className={`p-4 border-2 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 shadow-md ${
                      isInWishlist 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-red-500 hover:bg-red-50'
                    }`}
                    aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart 
                      className={`w-6 h-6 transition-colors ${
                        isInWishlist 
                          ? 'text-red-500 fill-red-500' 
                          : 'text-gray-600 hover:text-red-500'
                      }`} 
                    />
                  </button>
                </div>

                <p className="text-sm text-gray-600 text-center">
                  <span className="inline-flex items-center gap-1 text-medical font-medium">
                    <Check className="w-4 h-4" />
                    {product.inStock ? 'In Stock - Ships within 24-48 hours' : 'Currently Unavailable'}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-200">
            {['description', 'features', 'specifications', 'reviews', 'faq'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-semibold capitalize transition-all duration-200 border-b-2 ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-primary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About {product.name}</h2>
                <p className="text-gray-700 leading-relaxed mb-6">{product.longDescription}</p>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-6 h-6 text-medical flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">What's in the Box</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.inBox.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                      <Package className="w-5 h-5 text-primary" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">How to Use</h3>
                <p className="text-gray-700 leading-relaxed">{product.usage}</p>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {product.features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
                      <Icon className="w-12 h-12 text-primary mb-4" />
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                    </div>
                  )
                })}
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-semibold text-gray-900 border-b border-gray-200 w-1/3">
                          {key}
                        </td>
                        <td className="px-6 py-4 text-gray-700 border-b border-gray-200">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-2">{product.rating}</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">Based on {product.reviews} reviews</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {product.testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                          {testimonial.date && (
                            <p className="text-xs text-gray-500 mt-1">{testimonial.date}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
                      {testimonial.verified && (
                        <div className="mt-4 flex items-center gap-2 text-medical text-sm font-medium">
                          <Check className="w-4 h-4" />
                          Verified Purchase
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4">
                {product.faqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-gray-900">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-primary transition-transform duration-200 ${
                          expandedFaq === index ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFaq === index && (
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <CartSidebar />
    </div>
  )
}
