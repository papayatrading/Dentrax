'use client'

import { motion } from 'framer-motion'
import { RotateCcw, Gauge, Battery, Droplets, Shield, Plane } from 'lucide-react'

const features = [
  { icon: RotateCcw, title: '360° Nozzle', desc: 'Rotates freely for complete reach.' },
  { icon: Gauge, title: '3 Pressure Modes', desc: 'Gentle • Normal • Power for every gum type.' },
  { icon: Battery, title: 'Rechargeable Battery', desc: 'Up to 30 days per charge.' },
  { icon: Droplets, title: '300 ml Tank', desc: 'Large capacity for uninterrupted use.' },
  { icon: Shield, title: 'IPX7 Waterproof', desc: 'Safe to use in the shower.' },
  { icon: Plane, title: 'Travel Ready', desc: 'Compact, lockable, airline-friendly design.' },
]

const FeatureHighlights = () => (
  <section className="py-20 bg-clean">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6">
          Clinically <span className="text-primary">Proven</span> Technology
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Advanced features designed for superior oral health outcomes
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 text-center group"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
              <feature.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-text mb-3">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Clinical evidence section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 text-center"
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-medical mb-2">99.9%</div>
              <div className="text-sm text-gray-600">Plaque Removal Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">4x</div>
              <div className="text-sm text-gray-600">More Effective Than String Floss</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">30+</div>
              <div className="text-sm text-gray-600">Clinical Studies Published</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default FeatureHighlights