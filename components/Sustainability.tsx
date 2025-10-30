'use client'

import { motion } from 'framer-motion'
import { Leaf, Recycle, Battery, Heart } from 'lucide-react'

const Sustainability = () => (
  <section className="py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-20 left-20 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-800 to-emerald-700 bg-clip-text text-transparent">
          Designed for a Cleaner Planet
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          From recyclable packaging to long-life components, Dentrax devices are built to minimize waste and maximize impact.
          Our mission goes beyond smiles — it's about responsibility.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Recycle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Recyclable Packaging</h3>
          <p className="text-gray-600">100% recyclable materials with minimal plastic use</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Battery className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Long-Life Components</h3>
          <p className="text-gray-600">Designed for 3+ years of daily use with replaceable parts</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">Sustainable Manufacturing</h3>
          <p className="text-gray-600">Energy-efficient production with reduced carbon footprint</p>
        </motion.div>
      </div>
    </div>
  </section>
)

export default Sustainability