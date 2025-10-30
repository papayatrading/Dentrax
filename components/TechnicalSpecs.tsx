'use client'

import { motion } from 'framer-motion'
import { Battery, Gauge, Droplets, Zap, Shield, Award } from 'lucide-react'

const specs = [
  { icon: Battery, feature: 'Battery', spec: '2000 mAh (30 days)', color: 'from-green-500 to-emerald-600' },
  { icon: Gauge, feature: 'Pressure Range', spec: '30–120 PSI', color: 'from-blue-500 to-cyan-600' },
  { icon: Droplets, feature: 'Water Tank', spec: '300 ml', color: 'from-blue-400 to-blue-600' },
  { icon: Zap, feature: 'Charging', spec: 'USB-C', color: 'from-purple-500 to-indigo-600' },
  { icon: Shield, feature: 'Waterproof', spec: 'IPX7', color: 'from-teal-500 to-cyan-600' },
  { icon: Award, feature: 'Certification', spec: 'CE / RoHS', color: 'from-amber-500 to-orange-600' },
]

const TechnicalSpecs = () => (
  <section id="technical-specs" className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
    {/* Animated background elements */}
    <div className="absolute inset-0">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-20 left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
      />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
          Technical Specifications
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Engineered for performance, built for reliability
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {specs.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{
              scale: 1.05,
              y: -8,
              transition: { duration: 0.2 }
            }}
            className="group relative"
          >
            {/* Card background with gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`}></div>

            {/* Main card */}
            <div className="relative bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl p-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 h-full">
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} mb-4 shadow-lg`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                  {item.feature}
                </h3>
                <p className="text-2xl font-semibold bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent">
                  {item.spec}
                </p>
              </div>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certification badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center mt-16"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-full shadow-md">
          <Award className="w-6 h-6 text-amber-600" />
          <span className="text-amber-800 font-semibold">Internationally Certified</span>
        </div>
      </motion.div>
    </div>
  </section>
)

export default TechnicalSpecs