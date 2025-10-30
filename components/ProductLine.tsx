'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Droplets, Zap, Battery, Shield, Star, Check } from 'lucide-react'
import { useCart } from '../app/contexts/CartContext'

const products = [
  {
    id: 'fx3',
    name: 'Dentrax FX3',
    tagline: 'Floss with Power. Smile with Confidence.',
    price: '89 JD',
    image: '/images/FX3.webp',
    highlights: [
      '3 Pressure Modes: Soft • Normal • Power',
      '300 ml Tank for continuous cleaning',
      '360° Rotating Nozzle',
      'Type-C Fast Charging (2000 mAh ≈ 30 days)',
      'IPX7 Waterproof',
      'CE / RoHS Certified'
    ],
    description: 'Experience deep precision cleaning with Dentrax FX3. Its high-pressure micro-pulses remove plaque and debris from hard-to-reach areas — gentle on gums, tough on bacteria.',
    icon: Droplets,
    color: 'from-blue-500 to-cyan-600',
    featured: true
  },
  {
    id: 'tb3-pro',
    name: 'Dentrax TB3 Pro',
    tagline: 'Professional Cleaning. Everyday Comfort.',
    price: '44.5 JD',
    image: '/images/TB3PRO.webp',
    highlights: [
      '40,000 Sonic Vibrations per Minute',
      '4 Modes: Clean • White • Polish • Massage',
      'Smart Pressure Sensor',
      'IPX7 Waterproof',
      '30-Day Battery Life • USB-C Charging',
      'Replaceable Brush Heads'
    ],
    description: 'Designed for precision and comfort, TB3 Pro adapts to your brushing style. Smart sensors protect your gums while sonic vibrations ensure a deeper, brighter clean.',
    icon: Zap,
    color: 'from-purple-500 to-indigo-600',
    featured: false
  },
  {
    id: 'tb3-light',
    name: 'Dentrax TB3 Light',
    tagline: 'Lightweight. Powerful. Travel-Ready.',
    price: '18.5 JD',
    image: '/images/TP3LIGHT.jpg',
    highlights: [
      '30,000 Sonic Vibrations per Minute',
      '2 Modes: Standard • Gentle',
      '20-Day Battery Life',
      'IPX7 Waterproof',
      'Compact Travel Case Included'
    ],
    description: 'Small in size, big in performance. TB3 Light is designed for travel, offering effortless cleaning wherever you go — powered by Dentrax innovation.',
    icon: Battery,
    color: 'from-green-500 to-emerald-600',
    featured: false
  }
]

const ProductLine = () => {
  const { addItem, openCart } = useCart()

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price.replace('$', '')),
      image: product.image
    })
    openCart()
  }

  return (
    <section id="products" className="py-24 bg-clean">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold mb-4 text-text">
          Professional <span className="text-primary">Oral Care</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Clinically proven devices designed for optimal oral health
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative group h-full"
          >
            {product.featured && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </div>
              </div>
            )}

            <div className={`relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 group-hover:shadow-2xl transition-all duration-500 h-full flex flex-col ${product.featured ? 'ring-2 ring-primary/20' : ''}`}>
              {/* Product Image */}
              <div className="relative h-64 bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-t-3xl"></div>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="relative z-10 object-contain"
                />
                <div className="absolute top-4 right-4 z-20">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                {/* Clinical badge */}
                <div className="absolute bottom-4 left-4 z-20">
                  <div className="bg-medical/10 text-medical px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-medical/20">
                    Clinically Tested
                  </div>
                </div>
              </div>

              {/* Product Content */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-text mb-2">{product.name}</h3>
                  <p className="text-primary font-bold text-xl">{product.price}</p>
                  <p className="text-gray-600 italic">{product.tagline}</p>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

                {/* Highlights */}
                <div className="space-y-3 mb-8 flex-grow">
                  {product.highlights.slice(0, 4).map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-medical mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Single CTA Button for All Products */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center mt-16"
      >
        <Link href="/shop">
          <button className="bg-gradient-to-r from-primary via-secondary to-primary text-white px-12 py-5 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-500 hover:from-primary/90 hover:via-secondary/90 hover:to-primary/90">
            Shop
          </button>
        </Link>
      </motion.div>
    </div>
  </section>
)
}

export default ProductLine