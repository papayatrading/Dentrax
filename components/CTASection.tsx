'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const CTASection = () => (
  <section className="py-24 bg-gradient-to-r from-primary via-secondary to-primary relative overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
      <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
    </div>

    <div className="container mx-auto px-4 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Professional Oral Care,<br />
          <span className="text-white/90">Made Simple</span>
        </h2>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Clinically proven technology meets everyday convenience. Transform your oral health routine today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link href="/shop">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary px-16 py-6 rounded-3xl font-bold text-2xl shadow-2xl hover:shadow-3xl transform transition-all duration-300"
            >
              SHOP NOW
            </motion.button>
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-medical rounded-full"></div>
            <span>Clinically Tested</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-medical rounded-full"></div>
            <span>FDA Approved</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-medical rounded-full"></div>
            <span>CE Certified</span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default CTASection