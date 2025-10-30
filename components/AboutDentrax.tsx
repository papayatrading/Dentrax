'use client'

import { motion } from 'framer-motion'
import { Heart, Shield, Sparkles } from 'lucide-react'
import Link from 'next/link'

const AboutDentrax = () => (
  <section id="about-dentrax" className="py-20 bg-clean">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6 leading-tight">
                Engineered for <span className="text-primary">Confident Smiles</span>
              </h2>
              <div className="w-16 h-1 bg-primary mb-6"></div>
            </div>

            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Dentrax is a premium oral-care brand from <strong className="text-primary">Roxate Ltd (UK)</strong>,
                combining medical-grade engineering with minimalist design.
              </p>
              <p>
                Our mission is simple — make daily oral care smarter, cleaner, and more human.
                From high-pressure water flossers to advanced sonic toothbrushes, every Dentrax device is built to deliver precision, performance, and trust.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <Link href="/shop">
                <button className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Explore Our Products
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right side - Visual elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Professional stats cards */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2">10M+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl font-bold text-medical mb-2">99.9%</div>
                <div className="text-sm text-gray-600">Plaque Removal</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl font-bold text-secondary mb-2">50+</div>
                <div className="text-sm text-gray-600">Clinical Studies</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl font-bold text-trust mb-2">25</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </motion.div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">CE Certified</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">FDA Approved</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">Clinically Tested</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
)

export default AboutDentrax