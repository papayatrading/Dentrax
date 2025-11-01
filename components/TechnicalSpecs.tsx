'use client'

import { motion } from 'framer-motion'
import { Battery, Gauge, Droplets, Zap, Shield, Award } from 'lucide-react'

const specs = [
  { icon: Battery, title: 'Battery Life', value: '2000 mAh (30 days)' },
  { icon: Gauge, title: 'Pressure Range', value: '30–120 PSI' },
  { icon: Droplets, title: 'Water Capacity', value: '300 ml' },
  { icon: Zap, title: 'Fast Charging', value: 'USB-C' },
  { icon: Shield, title: 'Waterproof', value: 'IPX7 Rated' },
  { icon: Award, title: 'Certification', value: 'CE / RoHS' },
]

const TechnicalSpecs = () => (
  <section id="technical-specs" className="py-20 lg:py-32 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 lg:mb-20"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
          Technical <span className="text-primary">Specifications</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          Engineered for performance, built for reliability
        </p>
      </motion.div>

      {/* Specs Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-center gap-4 p-5 lg:p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <spec.icon className="w-6 h-6 lg:w-7 lg:h-7 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-base lg:text-lg font-semibold text-text mb-1">
                    {spec.title}
                  </h3>
                  <p className="text-sm lg:text-base text-gray-600">{spec.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certification Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 lg:mt-20 text-center"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-full">
          <Award className="w-5 h-5 text-primary" />
          <span className="text-text font-semibold text-sm lg:text-base">Internationally Certified</span>
        </div>
      </motion.div>
    </div>
  </section>
)

export default TechnicalSpecs