'use client'

import { motion } from 'framer-motion'
import { Leaf, Recycle, Battery, Heart } from 'lucide-react'

const sustainabilityFeatures = [
  {
    icon: Recycle,
    title: 'Recyclable Packaging',
    description: '100% recyclable materials with minimal plastic use',
  },
  {
    icon: Battery,
    title: 'Long-Life Components',
    description: 'Designed for 3+ years of daily use with replaceable parts',
  },
  {
    icon: Heart,
    title: 'Sustainable Manufacturing',
    description: 'Energy-efficient production with reduced carbon footprint',
  },
]

const Sustainability = () => (
  <section className="py-20 lg:py-32 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 lg:mb-20"
      >
        <div className="w-16 h-16 lg:w-20 lg:h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-8 h-8 lg:w-10 lg:h-10 text-primary" />
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
          Designed for a <span className="text-primary">Cleaner Planet</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          From recyclable packaging to long-life components, Dentrax devices are built to minimize waste and maximize impact.
          Our mission goes beyond smiles — it's about responsibility.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sustainabilityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col items-center text-center p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 h-full">
                <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 lg:w-7 lg:h-7 text-primary" />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm lg:text-base text-gray-600">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Sustainability