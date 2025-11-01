import { Zap, Droplets, Package, Award, Shield } from 'lucide-react'
import { loadProducts, saveProducts } from './productStorage'

export interface Product {
  id: string | number
  name: string
  tagline: string
  price: number
  originalPrice: number
  image: string
  rating: number
  reviews: number
  inStock?: boolean
  stock?: number
  status?: string
  category: string
  sku: string
  warranty: string
  shipping?: string
  gallery: string[]
  highlights: string[]
  description: string
  longDescription: string
  features: Array<{
    title: string
    description: string
    icon?: any
  }>
  benefits: string[]
  specifications: Record<string, string>
  inBox: string[]
  usage: string
  testimonials?: Array<{
    name: string
    role: string
    rating: number
    text: string
    verified: boolean
    date?: string
  }>
  faqs?: Array<{
    question: string
    answer: string
  }>
  icon?: any
  color?: string
  featured?: boolean
}

const defaultProductsData: Product[] = [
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
    stock: 45,
    status: 'active',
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
    icon: Shield,
    color: 'from-blue-500 to-cyan-600',
    featured: true,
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
    stock: 32,
    status: 'active',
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
    icon: Zap,
    color: 'from-purple-500 to-indigo-600',
    featured: false,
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
    stock: 54,
    status: 'active',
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
    icon: Package,
    color: 'from-sky-400 to-cyan-500',
    featured: false,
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

// Initialize products data from S3, or use default data
let productsData: Product[] = []
let initPromise: Promise<void> | null = null

async function initializeProducts(): Promise<void> {
  const savedProducts = await loadProducts()
  if (savedProducts.length > 0) {
    console.log('[initializeProducts] Loaded', savedProducts.length, 'products from storage')
    productsData = savedProducts
  } else {
    console.log('[initializeProducts] Using default products, saving to storage...')
    productsData = defaultProductsData
    await saveProducts(defaultProductsData)
  }
}

// Initialize on first use
function ensureInitialized(): Promise<void> {
  if (!initPromise) {
    initPromise = initializeProducts()
  }
  return initPromise
}

// Helper functions for managing products
export async function getAllProducts(): Promise<Product[]> {
  await ensureInitialized()
  console.log('[getAllProducts] Current products count:', productsData.length)
  return productsData
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await ensureInitialized()
  return productsData.find(p => p.id === id || p.id === id)
}

export async function createProduct(productData: Partial<Product>): Promise<Product> {
  await ensureInitialized()
  const newId = `product-${Date.now()}`
  const newProduct: Product = {
    // Required fields with defaults
    id: newId,
    name: productData.name || 'Untitled Product',
    tagline: productData.tagline || '',
    price: productData.price || 0,
    originalPrice: productData.originalPrice || productData.price || 0,
    image: productData.image || '/images/placeholder.webp',
    rating: productData.rating || 4.5,
    reviews: productData.reviews || 0,
    category: productData.category || 'Water Flosser',
    sku: productData.sku || `SKU-${newId}`,
    warranty: productData.warranty || '24 months',
    gallery: productData.gallery || [productData.image || '/images/placeholder.webp'],
    highlights: productData.highlights || [],
    description: productData.description || '',
    longDescription: productData.longDescription || productData.description || '',
    features: productData.features || [],
    benefits: productData.benefits || [],
    specifications: productData.specifications || {},
    inBox: productData.inBox || [],
    usage: productData.usage || '',
    
    // Optional fields
    inStock: (productData.stock || 0) > 0,
    stock: productData.stock || 0,
    status: (productData.stock || 0) > 0 ? 'active' : 'out_of_stock',
    shipping: productData.shipping,
    testimonials: productData.testimonials,
    faqs: productData.faqs,
    icon: productData.icon,
    color: productData.color,
    featured: productData.featured
  }
  
  productsData.push(newProduct)
  await saveProducts(productsData) // Persist to S3
  console.log('[createProduct] Added product:', newProduct.id, newProduct.name, 'Total products:', productsData.length)
  return newProduct
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product | null> {
  await ensureInitialized()
  const index = productsData.findIndex(p => p.id === id || p.id === id)
  if (index === -1) return null
  
  productsData[index] = {
    ...productsData[index],
    ...productData,
    inStock: (productData.stock !== undefined ? productData.stock : productsData[index].stock || 0) > 0,
    status: (productData.stock !== undefined ? productData.stock : productsData[index].stock || 0) > 0 ? 'active' : 'out_of_stock'
  }
  
  await saveProducts(productsData) // Persist to S3
  return productsData[index]
}

export async function deleteProduct(id: string): Promise<boolean> {
  await ensureInitialized()
  const initialLength = productsData.length
  productsData = productsData.filter(p => p.id !== id && p.id !== id)
  if (productsData.length < initialLength) {
    await saveProducts(productsData) // Persist to S3
    return true
  }
  return false
}
