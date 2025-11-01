'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Palette, Zap, MousePointer, Battery, Luggage } from 'lucide-react'

const designFeatures = [
  { icon: Palette, text: 'Minimal, curved silhouette.' },
  { icon: Zap, text: 'Smooth matte finish with chrome accent.' },
  { icon: MousePointer, text: 'Simplified single-button control.' },
  { icon: Battery, text: 'Type-C charging port (dust-proof cap).' },
  { icon: Luggage, text: 'Compact enough for travel bag.' },
]

const DesignFocus = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Design Focus
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Where form meets function in perfect harmony
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <Image
              src="/images/dentrax-website.png"
              alt="FX3 Design"
              width={500}
              height={500}
              className="relative rounded-2xl border border-white/50"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl"></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="space-y-4">
            {designFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 8 }}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-800 font-medium leading-relaxed">{feature.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default DesignFocus