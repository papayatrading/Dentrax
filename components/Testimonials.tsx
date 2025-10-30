'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    title: 'DDS, Periodontist',
    quote: 'Dentrax FX3 delivers clinical-grade cleaning that rivals professional tools. My patients see remarkable improvements in gum health within weeks.',
    rating: 5,
    verified: true
  },
  {
    name: 'Michael Rodriguez',
    title: 'Daily User',
    quote: 'After years of gum issues, Dentrax changed everything. My dentist was amazed at the improvement in my periodontal health.',
    rating: 5,
    verified: true
  },
  {
    name: 'Emma Thompson',
    title: 'Orthodontic Patient',
    quote: 'Perfect for braces! The rotating nozzle reaches everywhere traditional floss can\'t. My orthodontist recommended it.',
    rating: 5,
    verified: true
  },
  {
    name: 'Dr. James Wilson',
    title: 'DMD, Family Dentistry',
    quote: 'I recommend Dentrax to all my patients. The clinical results are impressive, and patients love the ease of use.',
    rating: 5,
    verified: true
  }
]

const Testimonials = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6">
          Trusted by <span className="text-primary">Professionals</span> & Patients
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Real results from real people — backed by clinical evidence
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-clean p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-medical w-5 h-5" fill="currentColor" />
                ))}
              </div>
              {testimonial.verified && (
                <div className="bg-medical/10 text-medical px-3 py-1 rounded-full text-xs font-semibold">
                  ✓ Verified
                </div>
              )}
            </div>

            <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
              "{testimonial.quote}"
            </blockquote>

            <div className="border-t border-gray-200 pt-4">
              <div className="font-bold text-text">{testimonial.name}</div>
              <div className="text-primary text-sm font-medium">{testimonial.title}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust indicators */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 text-center"
      >
        <div className="bg-clean rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-medical mb-2">50K+</div>
              <div className="text-sm text-gray-600">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">98%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-trust mb-2">30+</div>
              <div className="text-sm text-gray-600">Clinical Studies</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default Testimonials