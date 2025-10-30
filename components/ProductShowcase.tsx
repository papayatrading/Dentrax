'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Shield, Lock, Zap, Target, Award } from 'lucide-react'

const ProductShowcase = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        {/* Left side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative bg-gradient-to-br from-primary/10 via-white to-secondary/10 p-10 rounded-3xl shadow-2xl border border-gray-100/50 backdrop-blur-sm">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,102,204,0.1),transparent_50%)] rounded-3xl"></div>

            <Image
              src="/images/488259861_1275485527582851_8143166211867248835_n.jpg"
              alt="Dentrax FX3 Professional Design"
              width={500}
              height={500}
              className="relative z-10 w-full h-auto object-contain drop-shadow-lg"
            />

            {/* Enhanced floating badges */}
            <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm text-primary px-4 py-2 rounded-2xl text-sm font-bold shadow-lg border border-primary/20 z-20 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Medical Grade
            </div>
            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm text-medical px-4 py-2 rounded-2xl text-sm font-bold shadow-lg border border-medical/20 z-20 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              IPX7 Waterproof
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full blur-sm"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-secondary/20 rounded-full blur-sm"></div>

            {/* Subtle border glow */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-primary/10"></div>
          </div>

          {/* Professional certification badge below */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-100">
              <div className="w-2 h-2 bg-medical rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-trust">Clinically Tested & Certified</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="mb-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6 leading-tight">
              Precision <span className="text-primary">Engineering</span>
            </h2>
            <div className="w-16 h-1 bg-primary mb-6"></div>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Crafted with medical-grade materials for lasting durability and safety.
              Every Dentrax device undergoes rigorous testing to meet the highest standards of quality and performance.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Shield, title: 'Medical-grade materials', desc: 'Lab-tested reliability and safety' },
              { icon: Lock, title: 'Leak-proof magnetic seals', desc: 'Advanced engineering for durability' },
              { icon: Zap, title: 'High-pressure micro-pump', desc: 'Precise water flow control' },
              { icon: Target, title: 'Ergonomic balance', desc: 'Designed for comfort and control' },
              { icon: Award, title: 'Global certifications', desc: 'CE, FDA, and RoHS compliant' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-text mb-1">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8"
          >
            <button
              onClick={() => {
                const element = document.getElementById('technical-specs');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Explore Technical Specs
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default ProductShowcase