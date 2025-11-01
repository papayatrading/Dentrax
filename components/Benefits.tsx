'use client'

import { motion } from 'framer-motion'
import { Sparkles, Heart, Shield, CheckCircle } from 'lucide-react'

const Benefits = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6">
          Clinically <span className="text-primary">Proven</span> Benefits
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Backed by science and trusted by professionals worldwide
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        <div>
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-2">99.9% Plaque Removal</h3>
                <p className="text-gray-600 leading-relaxed">Superior to manual brushing alone, delivering professional-grade cleaning results at home.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-2">Healthier Gums in 2 Weeks</h3>
                <p className="text-gray-600 leading-relaxed">Clinical studies show significant improvement in gum health and reduction in inflammation.</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div>
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-2">Reduces Bad Breath</h3>
                <p className="text-gray-600 leading-relaxed">Eliminates buildup and odor-causing bacteria for fresher breath throughout the day.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-clean transition-colors duration-300"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-2">Complements Your Routine</h3>
                <p className="text-gray-600 leading-relaxed">Works perfectly with brushing and traditional flossing for comprehensive oral care.</p>
              </div>
            </motion.div>
          </div>
        </div>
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
              <div className="text-3xl font-bold text-primary mb-2">14 Days</div>
              <div className="text-sm text-gray-600">Average Time to See Results</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-medical mb-2">93%</div>
              <div className="text-sm text-gray-600">User Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">50M+</div>
              <div className="text-sm text-gray-600">Floss Sessions Worldwide</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default Benefits